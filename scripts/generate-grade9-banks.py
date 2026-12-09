from pathlib import Path
import json, random, hashlib, collections
root=Path(__file__).resolve().parent.parent; src=(root/'docs/grade9/content.txt').read_text(encoding='utf-8'); books=[]
for line in src.splitlines():
    if not line.strip(): continue
    if line.startswith('###'):
        lesson={'id':f'{chapter["id"]}-l{len(chapter["lessons"])+1}','title':line[3:],'pairs':[],'direct':[]}; chapter['lessons'].append(lesson)
    elif line.startswith('##'):
        chapter={'id':f'{book["id"]}-c{len(book["chapters"])+1}','number':len(book['chapters'])+1,'title':line[2:],'lessons':[]}; book['chapters'].append(chapter)
    elif line.startswith('#'):
        id,title,code=line[1:].split('|'); book={'id':id,'title':title,'code':code,'chapters':[]}; books.append(book)
    elif line.startswith('?'):
        row=line[1:].split('|'); assert len(row)==6,(line,len(row));lesson['direct'].append(row)
    else:
        row=line.split('|'); assert len(row)==2,line; lesson['pairs'].append(row)
# Add computational variants: distinct values, answer and explanation generated from exact arithmetic.
sc=books[0];
def extra(ci,li,q,a,wrong,exp):
    vals=[str(a),*map(str,wrong)]; assert len(set(vals))==4,(q,vals);sc['chapters'][ci-1]['lessons'][li-1]['direct'].append([q,*vals,exp])
for i in range(1,11):
    t=i+4; v=i+2; d=t*v
    extra(4,1,f'متحرکی {d} متر را در {t} ثانیه طی می‌کند. تندی متوسط چند متر بر ثانیه است؟',v,[v+1,v+3,d],f'تندی متوسط = مسافت ÷ زمان = {d} ÷ {t} = {v} متر بر ثانیه.')
    v0=i+2; a=i+1; dt=i+3; v1=v0+a*dt
    extra(4,2,f'سرعت جسمی در مسیر مستقیم و بدون تغییر جهت از {v0} به {v1} متر بر ثانیه در {dt} ثانیه می‌رسد. شتاب متوسط چند متر بر مجذور ثانیه است؟',a,[a+1,a+2,v1],f'شتاب = ({v1} − {v0}) ÷ {dt} = {a} متر بر مجذور ثانیه.')
    m=i+2; a=i+3; f=m*a
    extra(5,1,f'برآیند نیرو بر جسمی به جرم {m} کیلوگرم باعث شتاب {a} متر بر مجذور ثانیه می‌شود. اندازه نیرو چند نیوتن است؟',f,[m+a,f+2,f*2],f'طبق قانون دوم نیوتن F = ma = {m} × {a} = {f} نیوتن.')
    m=i+2; w=m*10
    extra(5,2,f'با فرض g=10 N/kg، وزن جسم {m} کیلوگرمی چند نیوتن است؟',w,[m,w+10,w*2],f'وزن = جرم × شدت گرانش = {m} × 10 = {w} نیوتن.')
    area=i+2; p=(i+2)*10; f=area*p
    extra(8,1,f'نیروی عمودی {f} نیوتن بر سطح {area} متر مربع وارد می‌شود. فشار چند پاسکال است؟',p,[p+10,p*2,f],f'فشار = نیروی عمود بر سطح ÷ مساحت = {f} ÷ {area} = {p} پاسکال.')
    fi=(i+1)*10; A1=i+2; factor=i+3; A2=A1*factor; fo=fi*factor
    extra(8,2,f'در جک هیدرولیکی ایده‌آل، نسبت سطح پیستون بزرگ به کوچک {factor} است. اگر نیروی ورودی {fi} نیوتن باشد، نیروی خروجی چند نیوتن است؟',fo,[fi,fo+10,fo*2],f'فشار در دو پیستون برابر است؛ نیروی خروجی = {fi} × {factor} = {fo} نیوتن.')
    f=i+10; d=i+2; w=f*d
    extra(9,1,f'نیروی ثابت {f} نیوتن جسمی را {d} متر در جهت خود جابه‌جا می‌کند. کار انجام‌شده چند ژول است؟',w,[f+d,w+10,w*2],f'کار = نیرو × جابه‌جایی در راستای نیرو = {f} × {d} = {w} ژول.')
    wi=(i+1)*100; efficiency=40+i*5; wo=wi*efficiency//100
    extra(9,2,f'کار ورودی ماشینی {wi} ژول و کار مفید خروجی آن {wo} ژول است. بازده چند درصد است؟',efficiency,[efficiency-5,efficiency+5,100],f'بازده = ({wo} ÷ {wi}) × 100 = {efficiency} درصد.')
# Include examples for Persian grammar and writing; no claim these are textbook excerpts.
extras={
'persian':[
(1,1,'در عبارت «دانش چراغ راه است» دانش به چه چیزی تشبیه شده است؟','چراغ','راه','است','عبارت بدون تشبیه است','دانش مانند چراغ، راه زندگی را روشن می‌کند.'),
(1,2,'در جمله «نسیم با برگ‌ها سخن گفت» کدام آرایه برجسته است؟','تشخیص','تضاد','واج‌آرایی','حس‌آمیزی','سخن گفتن ویژگی انسانی است که به نسیم نسبت داده شده است.'),
(1,3,'کدام ترکیب وصفی است؟','آسمان روشن','کتاب دانش‌آموز','درخت باغ','رنگ گل','روشن صفت آسمان است.'),
(2,1,'در «دل او مانند آیینه پاک است» وجه شبه کدام است؟','پاکی','دل','آیینه','مانند','پاکی ویژگی مشترک دل و آیینه است.'),
(2,2,'در عبارت «گل و بلبل و باغ» کدام آرایه دیده می‌شود؟','مراعات نظیر','تضاد','اغراق','تلمیح','این سه واژه در یک حوزه معنایی قرار دارند.'),
(3,1,'نهاد جمله «دانش‌آموزان در کلاس مطالعه می‌کنند» کدام است؟','دانش‌آموزان','کلاس','مطالعه','می‌کنند','خبر جمله درباره دانش‌آموزان است.'),
(3,2,'کدام دو واژه متضادند؟','امید و یأس','امید و آرزو','راه و مسیر','علم و دانش','یأس به معنی ناامیدی است.'),
(3,3,'کدام ترکیب دارای اضافه تشبیهی است؟','دریای دانش','درِ خانه','کتاب علی','برگ درخت','دانش از نظر گستردگی به دریا مانند شده است.'),
(4,1,'در جمله «مریم کتاب را خواند» مفعول کدام است؟','کتاب','مریم','خواند','را','عمل خواندن بر کتاب واقع شده است.'),
(4,2,'در جمله ادبی «صد بار گفتم» اگر منظور تعداد واقعی نباشد، آرایه چیست؟','اغراق','تضاد','سجع','تلمیح','بزرگ‌نمایی برای تأکید، اغراق است.'),
(4,3,'در «انسان پارسا» صفت کدام است؟','پارسا','انسان','هر دو','هیچ‌کدام','پارسا ویژگی انسان را بیان می‌کند.'),
(5,1,'معنای کنایه «دست‌ودل‌باز» چیست؟','بخشنده','توانا در دویدن','دارای دست بزرگ','ناراحت','عبارت به سخاوت اشاره می‌کند.'),
(5,2,'کدام واژه در «ای دوست، به ما یاری کن» منادا است؟','دوست','ای','ما','یاری','دوست مخاطب مستقیم است.'),
(5,3,'کدام نمونه تضاد دارد؟','آشکار و نهان','خوب و نیک','دانش و علم','باغ و گل','آشکار و نهان معنای مخالف دارند.'),
(6,2,'کدام عنصر داستان زمان و مکان رخدادها را بیان می‌کند؟','فضای داستان','قافیه','ردیف','وزن عروضی','فضا و موقعیت داستان شامل زمان و مکان رخداد است.')],
'writing':[
(1,1,'پیش از نوشتن انشا کدام اقدام به نظم فکر کمک می‌کند؟','تهیه طرح کلی','انتخاب تصادفی جمله‌ها','حذف مقدمه','تکرار پایان','طرح کلی ترتیب ایده‌ها را مشخص می‌کند.'),
(2,1,'برای جلوگیری از تکرار «گفت» در متن چه روشی مناسب‌تر است؟','تنوع فعل با توجه به معنا','حذف همه فعل‌ها','افزودن واژه بی‌ربط','تکرار همان فعل در هر جمله','فعل‌هایی مانند پرسید، پاسخ داد و توضیح داد معنای دقیق‌تری می‌دهند.'),
(3,1,'برای نامه به مدیر مدرسه کدام عبارت مناسب‌تر است؟','از همکاری شما سپاسگزارم.','دمت گرم!','خودت می‌دونی دیگه!','مرسی داداش!','نامه رسمی به زبان معیار و محترمانه نیاز دارد.'),
(4,1,'کدام عبارت فضای شاد می‌سازد؟','صدای خنده در حیاط پیچید.','آسمان تیره و دلگیر بود.','سکوت سنگینی حاکم شد.','اشک بر گونه‌اش جاری شد.','خنده و شور، حال‌وهوای شادی ایجاد می‌کنند.'),
(5,1,'برای نوشته‌ای درباره آلودگی رودخانه کدام عنوان دقیق‌تر است؟','رودخانه‌ای در خطر','چیزهایی برای نوشتن','همه چیز','یک عنوان','عنوان «رودخانه‌ای در خطر» به موضوع مشخص اشاره می‌کند.'),
(6,1,'کدام قالب برای ثبت دقیق بازدید علمی مدرسه مناسب‌تر است؟','گزارش','افسانه','شعر غنایی','ضرب‌المثل','گزارش زمان، مکان، رخداد و مشاهده را منظم بیان می‌کند.'),
(7,1,'کدام جمله با افزودن جزئیات، موضوع را ملموس‌تر می‌کند؟','برگ‌های زرد زیر قدم‌ها خش‌خش می‌کردند.','درخت بود.','چیزی اتفاق افتاد.','آن‌جا جایی بود.','رنگ و صدا جزئیات حسی مشخصی به جمله می‌دهند.'),
(8,1,'املای معیار کدام عبارت درست است؟','می‌خواهم کتاب‌ها را بخوانم.','میخواهم کتابها را بخوانم.','می خواهم کتاب ها را بخوانم.','میخواهم کتاب ها را بخوانم.','در نگارش معیار، پیشوند می و پسوند ها با نیم‌فاصله نوشته می‌شوند.')]
}
for bid, rows in extras.items():
    b=next(b for b in books if b['id']==bid)
    for ci,li,*row in rows:b['chapters'][ci-1]['lessons'][li-1]['direct'].append(row)
# New, topic-based original items. Every chapter and subtopic has content, with deterministic answer placement.
for b in books:
    banks={'concept':[],'reverse':[],'application':[]}; all_prompts=set(); question_ids=set()
    for c in b['chapters']:
        for l in c['lessons']:
            pairs=l.pop('pairs'); direct=l.pop('direct')
            assert len(pairs)>=4 or len(direct)>=4,(b['id'],l['title'])
            def make(kind, idx, prompt, answer, other, exp, difficulty, mode):
                qid=f'g9-{l["id"]}-{kind}-{idx+1}'
                assert qid not in question_ids; question_ids.add(qid)
                assert prompt not in all_prompts,(b['id'],prompt);all_prompts.add(prompt)
                opts=[answer,*other]; assert len(opts)==4 and len(set(opts))==4,(qid,opts)
                rnd=random.Random(int(hashlib.sha256(qid.encode()).hexdigest()[:16],16));rnd.shuffle(opts)
                banks[kind].append(dict(id=qid,chapterId=c['id'],lessonId=l['id'],difficulty=difficulty,mode=mode,question=prompt,options=opts,correctIndex=opts.index(answer),explanation=exp))
            label=f'{c["title"]} · {l["title"]}' if c['title']!=l['title'] else c['title']
            for idx,(term,meaning) in enumerate(pairs):
                distract=[pairs[(idx+j)%len(pairs)] for j in (1,2,3)]
                explanation=f'«{term}»: {meaning}.'
                if b['id'] in ['english','arabic','quran']:
                    a=f'در «{label}»، معنی یا مفهوم «{term}» کدام است؟'; rev=f'در «{label}»، کدام واژه یا عبارت با این معنی سازگار است؟ «{meaning}»'
                else:
                    a=f'در «{label}»، کدام توضیح درباره «{term}» درست‌تر است؟'; rev=f'در «{label}»، این توضیح به کدام مفهوم یا مصداق اشاره دارد؟ «{meaning}»'
                make('concept',idx,a,meaning,[d[1] for d in distract],explanation,'easy','concept')
                make('reverse',idx,rev,term,[d[0] for d in distract],explanation,'medium','concept')
            for idx,(prompt,answer,d1,d2,d3,exp) in enumerate(direct):
                if b['id'] in ('english','workbook'): prompt=f'[{c["title"]}] {prompt}'
                make('application',idx,prompt,answer,[d1,d2,d3],exp,'challenge' if 'چند' in prompt and b['id']=='science' and idx>5 else 'medium','practice')
    b['banks']=[{'id':f'g9-{b["id"]}-{kind}','kind':kind,'questions':qs} for kind,qs in banks.items() if qs]
    print(b['id'],len(b['chapters']),sum(len(c['lessons']) for c in b['chapters']),[(x['kind'],len(x['questions'])) for x in b['banks']])
(root/'src/data/grade9BooksData.ts').write_text('// Generated from original topic-aligned EduMate practice items.\n// Do not describe these as questions from external publishers.\nimport type { Grade9PracticeBookData } from "./grade9BooksCatalog";\nexport const GRADE9_PRACTICE_BOOK_DATA: Grade9PracticeBookData[] = '+json.dumps(books,ensure_ascii=False,separators=(',',':')).replace('},{"id":', '},\n{"id":')+';\n', encoding='utf-8')
