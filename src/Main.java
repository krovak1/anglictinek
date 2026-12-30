package cz.krovak1.anglictinek;
import android.app.*;
import android.content.*;
import android.os.*;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import android.speech.tts.*;
import android.speech.*;
import android.media.*;
import java.util.Locale;
import java.io.*;
import org.json.JSONObject;

public class Main extends Activity {
 WebView web;
 TextToSpeech tts;

 String backup;
 public void onCreate(Bundle b){
  super.onCreate(b);new File(getCacheDir(),"practice.m4a").delete();
  FrameLayout frame=new FrameLayout(this);
  web=new WebView(this);
  frame.addView(web);
  setContentView(frame);
  frame.setOnApplyWindowInsetsListener((v,i)->{
   if(Build.VERSION.SDK_INT>=30){
    android.graphics.Insets a=i.getInsets(WindowInsets.Type.systemBars()|WindowInsets.Type.displayCutout()|WindowInsets.Type.ime());
    v.setPadding(a.left,a.top,a.right,a.bottom);
   }return i;
  });
  frame.requestApplyInsets();
  WebSettings w=web.getSettings();
  w.setJavaScriptEnabled(true);w.setDomStorageEnabled(true);
  w.setAllowFileAccess(false);w.setAllowContentAccess(false);w.setBlockNetworkLoads(true);
  w.setMediaPlaybackRequiresUserGesture(false);
  web.setWebViewClient(new WebViewClient(){
    public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r){return true;}
  });
  web.addJavascriptInterface(new Bridge(),"Pip");
  web.loadUrl("file:///android_asset/index.html");
 }
 void toast(String msg){Toast.makeText(this,msg,Toast.LENGTH_LONG).show();}
 volatile String catalogue="null";
 final java.util.List<Voice> voices=new java.util.ArrayList<>();
 Runnable pending;
 boolean paused=true;
 int generation;
 void initSpeech(){
  int current=++generation;
  if(tts!=null)tts.shutdown();
  catalogue="null";voices.clear();
  tts=new TextToSpeech(this,status->web.post(()->{
   if(current!=generation||isDestroyed())return;
   org.json.JSONArray list=new org.json.JSONArray();
   if(status==TextToSpeech.SUCCESS){
    tts.setOnUtteranceProgressListener(new UtteranceProgressListener(){
     public void onStart(String id){}
     public void onDone(String id){complete(id,true);}
     public void onError(String id){complete(id,false);}
     void complete(String id,boolean ok){
      web.post(()->{if(!paused&&generation==current)web.evaluateJavascript("speechDone("+JSONObject.quote(id)+","+ok+")",null);});
     }
    });
    java.util.Set<Voice> installed=tts.getVoices();
    if(installed!=null)for(Voice v:installed){
     String lang=v.getLocale().getLanguage();
     if(!lang.equals("en")&&!lang.equals("cs"))continue;
     if(v.isNetworkConnectionRequired() || (v.getFeatures()!=null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)))continue;
     voices.add(v);
    }
    java.util.Collections.sort(voices,(a,b)->{
     int diff=Integer.compare(b.getQuality(),a.getQuality());
     return diff!=0?diff:a.getName().compareTo(b.getName());
    });
    for(Voice v:voices)list.put(new org.json.JSONArray().put(v.getName()).put(v.getLocale().toLanguageTag()));
   }
   catalogue=list.toString();
   web.evaluateJavascript("window.refreshVoices && refreshVoices()",null);
   Runnable task=pending;pending=null;if(task!=null&&!paused)task.run();
  }));
 }
 void cancelSpeech(){pending=null;if(tts!=null)tts.stop();}
 void speakNow(String text,String lang,String name,float rate,String id){
  if(paused)return;
  String language=Locale.forLanguageTag(lang).getLanguage();
  Voice best=null;
  for(Voice v:voices){
   if(!v.getLocale().getLanguage().equals(language))continue;
   if(v.getName().equals(name)){best=v;break;}
   if(best==null)best=v;
   if(v.getLocale().toLanguageTag().equalsIgnoreCase(lang) && !best.getLocale().toLanguageTag().equalsIgnoreCase(lang))best=v;
  }
  if(best==null || tts.setVoice(best)!=TextToSpeech.SUCCESS ||
     tts.setSpeechRate(Math.max(.5f,Math.min(1.25f,rate)))!=TextToSpeech.SUCCESS ||
     tts.speak(text,TextToSpeech.QUEUE_FLUSH,null,id)!=TextToSpeech.SUCCESS)
   web.evaluateJavascript("speechDone("+JSONObject.quote(id)+",false)",null);
 }
 SpeechRecognizer recognizer;
 MediaRecorder recorder;
 MediaPlayer player;
 File clip;
 int micSerial;

 void feedback(String msg){
  web.evaluateJavascript("window.micResult && micResult("+JSONObject.quote(msg)+")",null);
 }
 void clearMic(boolean delete){
  micSerial++;
  if(recognizer!=null){recognizer.destroy();recognizer=null;}
  if(player!=null){player.release();player=null;}
  if(recorder!=null){
   try{recorder.stop();}catch(RuntimeException e){delete=true;}
   recorder.release();recorder=null;
  }
  if(delete&&clip!=null){clip.delete();clip=null;}
 }
 void mic(String mode,String locale){
  if(mode.equals("close")){clearMic(true);return;}
  if(paused)return;
  cancelSpeech();
  if(mode.equals("finish")){clearMic(false);feedback(clip==null?"empty":"saved");return;}
  clearMic(!mode.equals("play"));
  final int token=micSerial;
  try{
   if(mode.equals("play")){
    if(clip==null){feedback("empty");return;}
    player=new MediaPlayer();player.setDataSource(clip.getPath());player.prepare();
    player.setOnCompletionListener(mp->{if(token==micSerial){clearMic(false);feedback("saved");}});
    player.start();return;
   }
   if(mode.equals("listen")&&(Build.VERSION.SDK_INT<31||!SpeechRecognizer.isOnDeviceRecognitionAvailable(this))){feedback("unsupported");return;}
   if(checkSelfPermission(android.Manifest.permission.RECORD_AUDIO)!=0){
    
    requestPermissions(new String[]{android.Manifest.permission.RECORD_AUDIO},27);return;
   }
   if(mode.equals("record")){
    clip=new File(getCacheDir(),"practice.m4a");recorder=new MediaRecorder();
    recorder.setAudioSource(MediaRecorder.AudioSource.MIC);
    recorder.setOutputFormat(MediaRecorder.OutputFormat.MPEG_4);
    recorder.setAudioEncoder(MediaRecorder.AudioEncoder.AAC);
    recorder.setOutputFile(clip.getPath());recorder.prepare();recorder.start();feedback("recording");
    web.postDelayed(()->{if(token==micSerial&&recorder!=null)mic("finish",locale);},15000);
    return;
   }
   if(Build.VERSION.SDK_INT>=31){
    recognizer=SpeechRecognizer.createOnDeviceSpeechRecognizer(this);
    recognizer.setRecognitionListener(new RecognitionListener(){
     public void onReadyForSpeech(Bundle b){if(token==micSerial)feedback("ready");}
     public void onBeginningOfSpeech(){} public void onEndOfSpeech(){} public void onBufferReceived(byte[] b){}
     public void onRmsChanged(float f){} public void onPartialResults(Bundle b){} public void onEvent(int n,Bundle b){}
     public void onError(int e){if(token==micSerial){clearMic(true);feedback(e==12||e==13?"unsupported":"again");}}
     public void onResults(Bundle b){
      if(token!=micSerial)return;
      java.util.List<String> a=b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
      clearMic(true);feedback(a==null||a.isEmpty()?"again":"text:"+a.get(0));
     }
    });
    recognizer.startListening(new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
     .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL,RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
     .putExtra(RecognizerIntent.EXTRA_LANGUAGE,locale).putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE,true));
    web.postDelayed(()->{if(token==micSerial&&recognizer!=null){clearMic(true);feedback("again");}},20000);
   }
  }catch(Exception e){clearMic(true);feedback("again");}
 }
 public void onRequestPermissionsResult(int code,String[] perms,int[] result){
  super.onRequestPermissionsResult(code,perms,result);
  if(code==27){
   if(result.length==0||result[0]!=0){feedback("denied");return;}
   feedback("granted");
  }
 }

 public class Bridge{
  @JavascriptInterface public void microphone(String mode,String locale){runOnUiThread(()->mic(mode,locale));}
  @JavascriptInterface public void printSheet(){runOnUiThread(()->{
   android.print.PrintManager pm=(android.print.PrintManager)getSystemService(PRINT_SERVICE);
   if(pm!=null)pm.print("Anglictinek",web.createPrintDocumentAdapter("Anglictinek"),new android.print.PrintAttributes.Builder().setMediaSize(android.print.PrintAttributes.MediaSize.ISO_A4).build());
  });}

  @JavascriptInterface public String voices(){return catalogue;}
  @JavascriptInterface public void say(String text,String lang,String voice,float rate,String id){
   runOnUiThread(()->{
    if(paused)return;
    Runnable task=()->speakNow(text,lang,voice,rate,id);
    if("null".equals(catalogue))pending=task;else task.run();
   });
  }
  @JavascriptInterface public void stop(){runOnUiThread(()->cancelSpeech());}
  @JavascriptInterface public void settings(){runOnUiThread(()->{
   try{startActivity(new Intent("com.android.settings.TTS_SETTINGS"));}
   catch(Exception e){try{startActivity(new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA));}
   catch(Exception ignored){toast("V nastavení systému vyhledej Převod textu na řeč.");}}
  });}
  @JavascriptInterface public void exportData(String data){runOnUiThread(()->{
   backup=data;pick(Intent.ACTION_CREATE_DOCUMENT,10);
  });}
  @JavascriptInterface public void importData(){runOnUiThread(()->pick(Intent.ACTION_OPEN_DOCUMENT,11));}
 }
 void pick(String action,int request){
  Intent i=new Intent(action).setType("application/json").addCategory(Intent.CATEGORY_OPENABLE);
  if(request==10)i.putExtra(Intent.EXTRA_TITLE,"Anglictinek.json");
  try{startActivityForResult(i,request);}catch(Exception e){toast("Chybí správce souborů.");}
 }
 protected void onActivityResult(int request,int result,Intent i){
  super.onActivityResult(request,result,i);
  if(result!=RESULT_OK||i==null||i.getData()==null)return;
  try{
   if(request==10){
    try(OutputStream out=getContentResolver().openOutputStream(i.getData(),"wt")){out.write(backup.getBytes("UTF-8"));}
    toast("Záloha uložena.");
   }else if(request==11){
    try(InputStream in=getContentResolver().openInputStream(i.getData())){
     ByteArrayOutputStream data=new ByteArrayOutputStream();
     byte[] buf=new byte[8192];int n;
     while((n=in.read(buf))!=-1){data.write(buf,0,n);if(data.size()>5000000)throw new IOException();}
     web.evaluateJavascript("restore("+JSONObject.quote(data.toString("UTF-8"))+")",null);
    }
   }
  }catch(Exception e){toast("Soubor se nepodařilo zpracovat.");}
 }
 public void onBackPressed(){web.evaluateJavascript("nativeBack()",v->{if(!"true".equals(v))finish();});}
 protected void onPause(){paused=true;clearMic(true);cancelSpeech();web.evaluateJavascript("stop()",null);web.onPause();super.onPause();}
 protected void onResume(){super.onResume();web.onResume();paused=false;initSpeech();}
 protected void onDestroy(){generation++;if(tts!=null)tts.shutdown();web.destroy();super.onDestroy();}
}
