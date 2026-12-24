# words.json sementara (2,25 kata/dtk) untuk uji still sebelum suara ada
import sys,json
d=sys.argv[1];t=0;o=[]
for w in open(d+'/script.txt').read().split():
    k=.40+(.35 if w[-1] in '.?!' else .12 if w[-1]==',' else 0);o.append([w,round(t,2),round(t+.38,2)]);t+=k
json.dump(o,open(d+'/words.json','w'),ensure_ascii=False);print(d,round(t,1))
