<?php
$KEY = 'milli-change-me'; // رمز ورود سازمانی: حتماً عوض کنید
header('Content-Type: application/json; charset=utf-8');
function out($d,$c=200){http_response_code($c);echo json_encode($d,JSON_UNESCAPED_UNICODE);exit;}
if(!hash_equals($KEY,rawurldecode($_SERVER['HTTP_X_KEY']??'')))out(['error'=>'key'],401);
if(isset($_FILES['file'])){
  $x=strtolower(pathinfo($_FILES['file']['name'],PATHINFO_EXTENSION));
  if(!in_array($x,['png','jpg','jpeg','gif','webp','pdf','zip','rar','mp4','mov','ai','psd','eps','ttf','otf','woff2','doc','docx','xlsx','pptx','txt']))out(['error'=>'type'],400);
  if(!is_dir('uploads'))mkdir('uploads');
  $p='uploads/'.bin2hex(random_bytes(12)).'.'.$x;
  if(!move_uploaded_file($_FILES['file']['tmp_name'],$p))out(['error'=>'upload'],500);
  out(['url'=>$p]);
}
$f=fopen(__DIR__.'/data.php','c+');flock($f,LOCK_EX);
$raw=stream_get_contents($f);
$s=json_decode(substr($raw,strpos($raw,"\n")+1),true);
if($_SERVER['REQUEST_METHOD']==='POST'){
  $n=json_decode(file_get_contents('php://input'),true);
  if(!$n)out(['error'=>'data'],400);
  if($s && $n['v']!=$s['v'])out(['error'=>'conflict'],409);
  $n['v']++;ftruncate($f,0);rewind($f);
  fwrite($f,"<?php exit;?>\n".json_encode($n,JSON_UNESCAPED_UNICODE));
  out($n);
}
out($s?:new stdClass);
