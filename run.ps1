# pwd: {proj_root}/notes/
1..10 | %{ $n=$_; $c="Ch$('{0:D2}'-f$n)"; mkdir $c,$c/code -Force|Out-Null; ni "$c/ch$('{0:D2}'-f$n).md" -Force|Out-Null }