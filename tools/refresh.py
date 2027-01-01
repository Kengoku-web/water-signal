"""Fetch public Russian-language headlines. Publish only dates, hours and street facts."""
import json, re, html, time, pathlib, datetime, urllib.request
root=pathlib.Path(__file__).resolve().parents[1]
origin="https://www.bishkek.gov.kg/ru/post"
months="января февраля марта апреля мая июня июля августа сентября октября ноября декабря".split()
def fetch(url):
    req=urllib.request.Request(url,headers={"User-Agent":"WaterSignalBishkek/1.0 (student water notice index)"})
    with urllib.request.urlopen(req,timeout=20) as resp:
        return resp.read(3000000).decode('utf8')
def article(page):
    body=page.split('class="article-body">',1)[1].split('</div>',1)[0]
    return html.unescape(re.sub('<[^>]+>','',re.sub('<br[^>]*>|</p>', '\n',body))).replace('\xa0',' ').strip()
def facts(s):
    ds=re.findall(r'(\d{1,2})\s+('+'|'.join(months)+r')\s+(20\d\d)',s,re.I)
    ts=re.findall(r'(?<!\d)(\d{1,2}):(\d\d)(?!\d)',s)
    areas=re.findall(r'(?:район отключения|зона отключения|квадрат улиц)[^:\n]{0,45}:\s*([^\n]+)',s,re.I)
    if (len(ds),len(ts),len(areas))!=(1,2,1) or re.search('отмен|перенос|перенес|перенёс|возобнов|восстанов|не состо|кроме|исключ|отлож',s,re.I):return
    d,m,y=ds[0]
    day=datetime.date(int(y),months.index(m.lower())+1,int(d))
    start,end=[datetime.time(int(h),int(m)).strftime('%H:%M') for h,m in ts]
    area=areas[0].strip().rstrip('.')
    tail=s.split(areas[0],1)[-1].strip()
    if tail and not re.match('временное отключение|отключение связано|мп |уважаемые|напоминаем|причин',tail,re.I):return
    if not area or len(area)>220 or start>=end:return
    return dict(date=str(day),a=start,b=end,area=area)
def main():
    dest=root/'feed.json'
    previous=json.loads(dest.read_text())['news'] if dest.exists() else []
    news={str(q['id']):q for q in previous}
    found=set()
    for i in range(1,4):
        listing=fetch(origin+('' if i==1 else '?page='+str(i)))
        entries=re.findall(r'<a[^>]*href="(?:https?://(?:www\.)?bishkek\.gov\.kg)?/ru/post/(\d+)"[^>]*>([^<>]{4,400})</a>',listing)
        if not entries:raise ValueError("No listing parsed")
        for id,title in entries:
            if not re.search('без воды|не будет воды|водоснабжен|отключени.{0,30}вод|подач.{0,20}вод',title,re.I):continue
            found.add(id)
        time.sleep(1)
    for id in sorted(found,reverse=True)[:10]:
        page=fetch(origin+'/'+id)
        res=facts(article(page))
        news.pop(id,None)
        if res:news[id]=dict(id=id,**res)
        time.sleep(1)
    dest.write_text(json.dumps(dict(checked=datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'),news=sorted(news.values(),key=lambda v:v['date'],reverse=True)[:24]),ensure_ascii=False,indent=2)+'\n')
if __name__=='__main__':main()
