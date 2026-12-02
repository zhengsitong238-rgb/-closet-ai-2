// 真实商品图素材库：100 张 ZARA 官方中国站无人物单品图。
// 全部为 reference-only，仅课堂原型内部演示，不可公开商用或再分发。
// 字段：k=key p=path n=商品名 c=一级分类 s=细类 o=颜色 y=风格 e=季节 u=来源页 b=批次

const ROWS = [
  {"k":"top-navy-linen-sleeveless","p":"/images/web-products/top-navy-linen-sleeveless.jpg","n":"top navy linen sleeveless","c":"上装","s":"背心","o":"藏青","y":"简约/通勤","e":"春夏","u":"https://www.zara.com/cn/zh/zw-collection-linen-top-p04043007.html","b":1},
  {"k":"top-pink-linen-shirt","p":"/images/web-products/top-pink-linen-shirt.jpg","n":"top pink linen shirt","c":"上装","s":"衬衫","o":"粉色","y":"温柔/法式","e":"春夏","u":"https://www.zara.com/cn/zh/zw-collection-linen-shirt-with-pocket-p05344010.html","b":1},
  {"k":"top-black-pleated-shirt","p":"/images/web-products/top-black-pleated-shirt.jpg","n":"top black pleated shirt","c":"上装","s":"衬衫","o":"黑色","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/zw-collection-linen-shirt-with-pocket-p05344010.html","b":1},
  {"k":"bottom-gradient-wide-jeans","p":"/images/web-products/bottom-gradient-wide-jeans.jpg","n":"bottom gradient wide jeans","c":"下装","s":"阔腿牛仔裤","o":"浅蓝","y":"休闲/街头","e":"四季","u":"https://www.zara.com/cn/zh/zw-collection-mid-waist-patchwork-wide-leg-jeans-p04001257.html","b":1},
  {"k":"bottom-dark-barrel-jeans","p":"/images/web-products/bottom-dark-barrel-jeans.jpg","n":"bottom dark barrel jeans","c":"下装","s":"弧形牛仔裤","o":"深蓝","y":"休闲/复古","e":"四季","u":"https://www.zara.com/cn/zh/zw-collection-textured-mid-rise-wide-leg-jeans-p07627249.html","b":1},
  {"k":"bottom-ivory-wide-trousers","p":"/images/web-products/bottom-ivory-wide-trousers.jpg","n":"bottom ivory wide trousers","c":"下装","s":"阔腿西裤","o":"米白","y":"通勤/简约","e":"春夏","u":"https://www.zara.com/cn/zh/mid-rise-wide-leg-zw-collection-jeans-p09632292.html","b":1},
  {"k":"coat-camel-wool","p":"/images/web-products/coat-camel-wool.jpg","n":"coat camel wool","c":"外套","s":"羊毛大衣","o":"驼色","y":"通勤/法式","e":"秋冬","u":"https://www.zara.com/cn/zh/zw-collection-wool-blend-long-coat-p01255240.html","b":1},
  {"k":"coat-navy-wool","p":"/images/web-products/coat-navy-wool.jpg","n":"coat navy wool","c":"外套","s":"羊毛大衣","o":"藏青","y":"通勤/简约","e":"秋冬","u":"https://www.zara.com/cn/zh/zw-collection-wool-blend-long-coat-p03736265.html","b":1},
  {"k":"coat-pinstripe-navy","p":"/images/web-products/coat-pinstripe-navy.jpg","n":"coat pinstripe navy","c":"外套","s":"条纹西装大衣","o":"深蓝","y":"复古/通勤","e":"秋冬","u":"https://www.zara.com/cn/zh/zw-collection-wool-blend-pinstripe-coat-p07318136.html","b":1},
  {"k":"dress-white-pleated","p":"/images/web-products/dress-white-pleated.jpg","n":"dress white pleated","c":"连衣裙","s":"百褶吊带裙","o":"白色","y":"温柔/法式","e":"春夏","u":"https://www.zara.com/cn/zh/zw-collection-pleated-dress-p05289242.html","b":1},
  {"k":"dress-pink-beaded","p":"/images/web-products/dress-pink-beaded.jpg","n":"dress pink beaded","c":"连衣裙","s":"珠饰吊带裙","o":"粉色","y":"约会/温柔","e":"春夏","u":"https://www.zara.com/cn/zh/zw-collection-beaded-dress-p07521246.html","b":1},
  {"k":"dress-navy-halter","p":"/images/web-products/dress-navy-halter.jpg","n":"dress navy halter","c":"连衣裙","s":"挂脖长裙","o":"藏青","y":"法式/简约","e":"春夏","u":"https://www.zara.com/cn/zh/zw-collection-halter-neck-dress-p09035037.html","b":1},
  {"k":"shoes-black-patent-loafers","p":"/images/web-products/shoes-black-patent-loafers.jpg","n":"shoes black patent loafers","c":"鞋履","s":"漆皮乐福鞋","o":"黑色","y":"通勤/学院","e":"四季","u":"https://www.zara.com/cn/zh/gathered-patent-loafers-p12566810.html","b":1},
  {"k":"shoes-brown-suede-loafers","p":"/images/web-products/shoes-brown-suede-loafers.jpg","n":"shoes brown suede loafers","c":"鞋履","s":"麂皮乐福鞋","o":"棕色","y":"复古/休闲","e":"四季","u":"https://www.zara.com/cn/zh/casual-leather-loafers-p12684820.html","b":1},
  {"k":"shoes-grey-loafers","p":"/images/web-products/shoes-grey-loafers.jpg","n":"shoes grey loafers","c":"鞋履","s":"休闲乐福鞋","o":"灰色","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/casual-leather-loafers-p12684820.html","b":1},
  {"k":"shoes-black-loafer-side","p":"/images/web-products/shoes-black-loafer-side.jpg","n":"shoes black loafer side","c":"鞋履","s":"乐福鞋侧视","o":"黑色","y":"通勤/学院","e":"四季","u":"https://www.zara.com/cn/zh/gathered-patent-loafers-p12566810.html","b":1},
  {"k":"bag-camel-tote","p":"/images/web-products/bag-camel-tote.jpg","n":"bag camel tote","c":"包袋","s":"托特包","o":"驼色","y":"通勤/简约","e":"四季","u":"https://www.zara.com/cn/zh/tote-bag-with-handle-detail-p16076810.html","b":1},
  {"k":"bag-straw-crossbody","p":"/images/web-products/bag-straw-crossbody.jpg","n":"bag straw crossbody","c":"包袋","s":"编织斜挎包","o":"米色","y":"休闲/法式","e":"春夏","u":"https://www.zara.com/cn/zh/metallic-chain-crossbody-bag-p16085710.html","b":1},
  {"k":"necklace-gold-layered","p":"/images/web-products/necklace-gold-layered.jpg","n":"necklace gold layered","c":"配饰","s":"多层金属项链","o":"金色","y":"法式/复古","e":"四季","u":"https://www.zara.com/cn/zh/pack-of-4-combined-horn-and-star-necklaces-p01011227.html","b":1},
  {"k":"scarf-camel-bandana","p":"/images/web-products/scarf-camel-bandana.jpg","n":"scarf camel bandana","c":"配饰","s":"印花丝巾","o":"驼色/红","y":"法式/复古","e":"四季","u":"https://www.zara.com/cn/zh/floral-print-bandana-scarf-with-lace-trim-p03920268.html","b":1},
  {"k":"top-00-04174666490-e1","p":"/images/web-products/top-00-04174666490-e1.jpg","n":"长袖 T 恤","c":"上装","s":"T恤","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p04174666.html","b":2},
  {"k":"top-01-04805130031-e1","p":"/images/web-products/top-01-04805130031-e1.jpg","n":"PEANUTS™水洗效果卫衣","c":"上装","s":"连帽卫衣","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p04805130.html","b":2},
  {"k":"top-02-02157227051-e1","p":"/images/web-products/top-02-02157227051-e1.jpg","n":"动物纹印花丝缎质感挂脖领上衣","c":"上装","s":"上衣","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p07092625.html","b":2},
  {"k":"top-03-08030399800-e1","p":"/images/web-products/top-03-08030399800-e1.jpg","n":"细腰带丝缎质感衬衫","c":"上装","s":"衬衫","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p08030896.html","b":2},
  {"k":"top-04-02008104330-e1","p":"/images/web-products/top-04-02008104330-e1.jpg","n":"PAISLEY印花衬衫","c":"上装","s":"衬衫","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p02008104.html","b":2},
  {"k":"top-05-02893909681-e1","p":"/images/web-products/top-05-02893909681-e1.jpg","n":"100%山羊绒针织背心 LIMITED EDITION","c":"上装","s":"针织衫","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p02893909.html","b":2},
  {"k":"top-06-05107269800-e1","p":"/images/web-products/top-06-05107269800-e1.jpg","n":"ZW 系列串珠刺绣衬衫","c":"上装","s":"衬衫","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p05107269.html","b":2},
  {"k":"top-07-04644131700-e1","p":"/images/web-products/top-07-04644131700-e1.jpg","n":"BETTY BOOP™ 水洗效果 t 恤","c":"上装","s":"T恤","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p04644131.html","b":2},
  {"k":"top-08-01528841712-e1","p":"/images/web-products/top-08-01528841712-e1.jpg","n":"蕾丝叠层装饰上衣","c":"上装","s":"上衣","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p01528841.html","b":2},
  {"k":"top-09-00858772628-e1","p":"/images/web-products/top-09-00858772628-e1.jpg","n":"SUPIMA® 半高领 T 恤","c":"上装","s":"T恤","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p00858772.html","b":2},
  {"k":"top-10-01758208942-e1","p":"/images/web-products/top-10-01758208942-e1.jpg","n":"ZW 系列珠片饰蕾丝上衣","c":"上装","s":"上衣","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p01758208.html","b":2},
  {"k":"top-11-08779736303-e1","p":"/images/web-products/top-11-08779736303-e1.jpg","n":"细针金属色线针织衫","c":"上装","s":"针织衫","o":"金","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p08779736.html","b":2},
  {"k":"top-12-03920006711-e1","p":"/images/web-products/top-12-03920006711-e1.jpg","n":"连帽针织衫","c":"上装","s":"针织衫","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p03920006.html","b":2},
  {"k":"top-13-03921106423-e1","p":"/images/web-products/top-13-03921106423-e1.jpg","n":"珠宝领口短袖针织衫","c":"上装","s":"针织衫","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p03921106.html","b":2},
  {"k":"bottom-14-08417801401-e1","p":"/images/web-products/bottom-14-08417801401-e1.jpg","n":"基本款绒布直筒可调下摆裤子","c":"下装","s":"休闲裤","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p08417801.html","b":2},
  {"k":"bottom-15-05039844407-e1","p":"/images/web-products/bottom-15-05039844407-e1.jpg","n":"软质撞色条纹裤子","c":"下装","s":"休闲裤","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p05039844.html","b":2},
  {"k":"bottom-16-03253144055-e1","p":"/images/web-products/bottom-16-03253144055-e1.jpg","n":"绒布慢跑裤","c":"下装","s":"休闲裤","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p03253144.html","b":2},
  {"k":"bottom-17-02511728800-e1","p":"/images/web-products/bottom-17-02511728800-e1.jpg","n":"皮革效果阔腿裤","c":"下装","s":"休闲裤","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p02511728.html","b":2},
  {"k":"bottom-18-05216259700-e1","p":"/images/web-products/bottom-18-05216259700-e1.jpg","n":"ZW 系列中腰拼布牛仔裤","c":"下装","s":"牛仔裤","o":"蓝","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p05216259.html","b":2},
  {"k":"bottom-19-02678203914-e1","p":"/images/web-products/bottom-19-02678203914-e1.jpg","n":"ZW 系列天鹅绒蕾丝裙子","c":"下装","s":"半裙","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p02678203.html","b":2},
  {"k":"bottom-20-06390128800-e1","p":"/images/web-products/bottom-20-06390128800-e1.jpg","n":"ZW 系列天鹅绒叠层装饰裙子","c":"下装","s":"半裙","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p06390128.html","b":2},
  {"k":"bottom-21-07829870104-e1","p":"/images/web-products/bottom-21-07829870104-e1.jpg","n":"亮光条纹腰带裤子","c":"下装","s":"休闲裤","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p07829870.html","b":2},
  {"k":"bottom-22-08228021250-e1","p":"/images/web-products/bottom-22-08228021250-e1.jpg","n":"Z1975 高腰长版常规牛仔裤","c":"下装","s":"牛仔裤","o":"蓝","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p08228021.html","b":2},
  {"k":"bottom-23-04387411800-e1","p":"/images/web-products/bottom-23-04387411800-e1.jpg","n":"皮革效果长款休闲短裤","c":"下装","s":"短裤","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p04387411.html","b":2},
  {"k":"bottom-24-08025636800-e1","p":"/images/web-products/bottom-24-08025636800-e1.jpg","n":"拼接天鹅绒直筒裤","c":"下装","s":"休闲裤","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p08025636.html","b":2},
  {"k":"bottom-25-04088042500-e1","p":"/images/web-products/bottom-25-04088042500-e1.jpg","n":"ZW 系列印花中腰直筒牛仔裤","c":"下装","s":"牛仔裤","o":"蓝","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p04088042.html","b":2},
  {"k":"bottom-26-08073041800-e1","p":"/images/web-products/bottom-26-08073041800-e1.jpg","n":"滑雪系列 RECCO® 工业技术疏水直筒裤","c":"下装","s":"休闲裤","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p08073041.html","b":2},
  {"k":"bottom-27-02023885724-e1","p":"/images/web-products/bottom-27-02023885724-e1.jpg","n":"ZW 系列口袋褶裤","c":"下装","s":"休闲裤","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p02023885.html","b":2},
  {"k":"outer-28-02893198330-e1","p":"/images/web-products/outer-28-02893198330-e1.jpg","n":"花卉提花针织大衣外套","c":"外套","s":"羊毛大衣","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p02893198.html","b":2},
  {"k":"outer-29-09598224836-e1","p":"/images/web-products/outer-29-09598224836-e1.jpg","n":"珠片针织外套","c":"外套","s":"夹克","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p09598224.html","b":2},
  {"k":"outer-30-05755128700-e1","p":"/images/web-products/outer-30-05755128700-e1.jpg","n":"人造皮草效果饰层针织外套","c":"外套","s":"皮草外套","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p05755128.html","b":2},
  {"k":"outer-31-04813863712-e1","p":"/images/web-products/outer-31-04813863712-e1.jpg","n":"软的拼接人造皮草效果外套","c":"外套","s":"皮草外套","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p04813863.html","b":2},
  {"k":"outer-32-05644152724-e1","p":"/images/web-products/outer-32-05644152724-e1.jpg","n":"拉链外套 ZA","c":"外套","s":"夹克","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p05644152.html","b":2},
  {"k":"outer-33-05536113401-e1","p":"/images/web-products/outer-33-05536113401-e1.jpg","n":"昆虫排扣针织外套","c":"外套","s":"夹克","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p05536113.html","b":2},
  {"k":"outer-34-04192127737-e1","p":"/images/web-products/outer-34-04192127737-e1.jpg","n":"系腰带针织大衣外套","c":"外套","s":"羊毛大衣","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p04192127.html","b":2},
  {"k":"outer-35-08490741038-e1","p":"/images/web-products/outer-35-08490741038-e1.jpg","n":"动物纹印花人造皮草效果大衣外套","c":"外套","s":"羊毛大衣","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p08490741.html","b":2},
  {"k":"outer-36-02661132207-e1","p":"/images/web-products/outer-36-02661132207-e1.jpg","n":"宽松羊毛大衣外套","c":"外套","s":"羊毛大衣","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p02661132.html","b":2},
  {"k":"outer-37-04192134807-e1","p":"/images/web-products/outer-37-04192134807-e1.jpg","n":"腰带款针织长款大衣外套","c":"外套","s":"羊毛大衣","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p04192134.html","b":2},
  {"k":"outer-38-07720636800-e1","p":"/images/web-products/outer-38-07720636800-e1.jpg","n":"搭扣腰带西装外套","c":"外套","s":"西装外套","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p07720636.html","b":2},
  {"k":"outer-39-09598192700-e1","p":"/images/web-products/outer-39-09598192700-e1.jpg","n":"花卉提花针织外套","c":"外套","s":"夹克","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p09598192.html","b":2},
  {"k":"outer-40-03046412505-e1","p":"/images/web-products/outer-40-03046412505-e1.jpg","n":"刺绣绳结扣西装外套","c":"外套","s":"西装外套","o":"其他","y":"简约/通勤","e":"四季","u":"https://www.zara.com/cn/zh/product-p03046412.html","b":2},
  {"k":"dress-41-07484158064-e1","p":"/images/web-products/dress-41-07484158064-e1.jpg","n":"条纹挂脖领迷笛连衣裙","c":"连衣裙","s":"连衣裙","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p07484158.html","b":2},
  {"k":"dress-42-08557970800-e1","p":"/images/web-products/dress-42-08557970800-e1.jpg","n":"珠片迷笛裙","c":"连衣裙","s":"连衣裙","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p08557970.html","b":2},
  {"k":"dress-43-06790104922-e1","p":"/images/web-products/dress-43-06790104922-e1.jpg","n":"ZW 系列丝缎质感迷笛裙","c":"连衣裙","s":"连衣裙","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p06790104.html","b":2},
  {"k":"dress-44-04387292737-e1","p":"/images/web-products/dress-44-04387292737-e1.jpg","n":"皮革效果叠层装饰迷笛裙子","c":"连衣裙","s":"连衣裙","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p04387292.html","b":2},
  {"k":"dress-45-02831128800-e1","p":"/images/web-products/dress-45-02831128800-e1.jpg","n":"ZW 系列丝缎质感三角形布长裙","c":"连衣裙","s":"长款连衣裙","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p02831128.html","b":2},
  {"k":"dress-46-01758217942-e1","p":"/images/web-products/dress-46-01758217942-e1.jpg","n":"ZW 系列珠片蕾丝迷笛裙","c":"连衣裙","s":"连衣裙","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p01758217.html","b":2},
  {"k":"dress-47-09002766803-e1","p":"/images/web-products/dress-47-09002766803-e1.jpg","n":"腰带直筒迷笛裙","c":"连衣裙","s":"连衣裙","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p09002766.html","b":2},
  {"k":"dress-48-02488040808-e1","p":"/images/web-products/dress-48-02488040808-e1.jpg","n":"ZW 系列透明硬纱珠片短裙","c":"连衣裙","s":"短款连衣裙","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p02488040.html","b":2},
  {"k":"dress-49-02548152330-e1","p":"/images/web-products/dress-49-02548152330-e1.jpg","n":"天鹅绒蕾丝迷笛裙子","c":"连衣裙","s":"连衣裙","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p02548152.html","b":2},
  {"k":"dress-50-03920011732-e1","p":"/images/web-products/dress-50-03920011732-e1.jpg","n":"ZW 系列串珠迷笛裙子","c":"连衣裙","s":"连衣裙","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p03920011.html","b":2},
  {"k":"dress-51-01165140712-e1","p":"/images/web-products/dress-51-01165140712-e1.jpg","n":"蕾丝拼接裙裤","c":"连衣裙","s":"连衣裙","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p01165140.html","b":2},
  {"k":"dress-52-05755116737-e1","p":"/images/web-products/dress-52-05755116737-e1.jpg","n":"珠片迷笛裙子","c":"连衣裙","s":"连衣裙","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p05755116.html","b":2},
  {"k":"shoes-53-15038710700-000-e1","p":"/images/web-products/shoes-53-15038710700-000-e1.jpg","n":"拼接运动鞋","c":"鞋履","s":"运动鞋","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p15038710.html","b":2},
  {"k":"shoes-54-15405810202-e1","p":"/images/web-products/shoes-54-15405810202-e1.jpg","n":"撞色运动鞋","c":"鞋履","s":"运动鞋","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p15405810.html","b":2},
  {"k":"shoes-55-15074810107-e1","p":"/images/web-products/shoes-55-15074810107-e1.jpg","n":"拼接运动鞋","c":"鞋履","s":"运动鞋","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p15074810.html","b":2},
  {"k":"shoes-56-15250810107-e1","p":"/images/web-products/shoes-56-15250810107-e1.jpg","n":"BAREFOOT 运动款舞蹈鞋","c":"鞋履","s":"运动鞋","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p15250810.html","b":2},
  {"k":"shoes-57-15209810700-e1","p":"/images/web-products/shoes-57-15209810700-e1.jpg","n":"露跟运动鞋","c":"鞋履","s":"运动鞋","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p15209810.html","b":2},
  {"k":"shoes-58-15421810001-e1","p":"/images/web-products/shoes-58-15421810001-e1.jpg","n":"拼接“赤足感”运动鞋","c":"鞋履","s":"运动鞋","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p15421810.html","b":2},
  {"k":"shoes-59-15480810001-e1","p":"/images/web-products/shoes-59-15480810001-e1.jpg","n":"后帮细节装饰运动鞋","c":"鞋履","s":"运动鞋","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p15480810.html","b":2},
  {"k":"shoes-60-15073810400-e1","p":"/images/web-products/shoes-60-15073810400-e1.jpg","n":"拼接运动鞋","c":"鞋履","s":"运动鞋","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p15073810.html","b":2},
  {"k":"shoes-61-15404811131-e1","p":"/images/web-products/shoes-61-15404811131-e1.jpg","n":"撞色运动鞋","c":"鞋履","s":"运动鞋","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p15404810.html","b":2},
  {"k":"shoes-62-15023810600-e1","p":"/images/web-products/shoes-62-15023810600-e1.jpg","n":"后帮装饰运动鞋","c":"鞋履","s":"运动鞋","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p15023810.html","b":2},
  {"k":"shoes-63-15470710001-e1","p":"/images/web-products/shoes-63-15470710001-e1.jpg","n":"德比轻便鞋后帮细节装饰","c":"鞋履","s":"休闲鞋","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p15470710.html","b":2},
  {"k":"shoes-64-15022810300-e1","p":"/images/web-products/shoes-64-15022810300-e1.jpg","n":"后帮装饰运动鞋","c":"鞋履","s":"运动鞋","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p15022810.html","b":2},
  {"k":"shoes-65-15481810700-e1","p":"/images/web-products/shoes-65-15481810700-e1.jpg","n":"皮革羊羔绒效果运动鞋","c":"鞋履","s":"运动鞋","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p15481810.html","b":2},
  {"k":"shoes-66-15239810517-e1","p":"/images/web-products/shoes-66-15239810517-e1.jpg","n":"赤足感舞蹈鞋","c":"鞋履","s":"运动鞋","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p15239810.html","b":2},
  {"k":"bag-67-16023910800-e1","p":"/images/web-products/bag-67-16023910800-e1.jpg","n":"亮光单肩包","c":"包袋","s":"单肩包","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p16023910.html","b":2},
  {"k":"bag-68-16129810600-e1","p":"/images/web-products/bag-68-16129810600-e1.jpg","n":"尼龙斜挎包","c":"包袋","s":"斜挎包","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p16129810.html","b":2},
  {"k":"bag-69-16502810800-e1","p":"/images/web-products/bag-69-16502810800-e1.jpg","n":"面料信封包","c":"包袋","s":"信封包","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p16502810.html","b":2},
  {"k":"bag-70-16134910721-e1","p":"/images/web-products/bag-70-16134910721-e1.jpg","n":"翻盖迷你手提包","c":"包袋","s":"手提包","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p16134910.html","b":2},
  {"k":"bag-71-16035910808-e1","p":"/images/web-products/bag-71-16035910808-e1.jpg","n":"亮光信封包","c":"包袋","s":"信封包","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p16035910.html","b":2},
  {"k":"bag-72-16174810800-e1","p":"/images/web-products/bag-72-16174810800-e1.jpg","n":"皮革单肩包","c":"包袋","s":"单肩包","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p16330810.html","b":2},
  {"k":"bag-73-16031910700-e1","p":"/images/web-products/bag-73-16031910700-e1.jpg","n":"皮革单肩包","c":"包袋","s":"单肩包","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p16031910.html","b":2},
  {"k":"bag-74-16498810700-e1","p":"/images/web-products/bag-74-16498810700-e1.jpg","n":"褶皱超大购物包","c":"包袋","s":"托特包","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p16498810.html","b":2},
  {"k":"bag-75-16201910721-e1","p":"/images/web-products/bag-75-16201910721-e1.jpg","n":"翻盖斜挎包","c":"包袋","s":"斜挎包","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p16201910.html","b":2},
  {"k":"bag-76-16493810800-e1","p":"/images/web-products/bag-76-16493810800-e1.jpg","n":"动物纹印花信封包","c":"包袋","s":"信封包","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p16493810.html","b":2},
  {"k":"bag-77-16126810626-e1","p":"/images/web-products/bag-77-16126810626-e1.jpg","n":"尼龙包","c":"包袋","s":"单肩包","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p16126810.html","b":2},
  {"k":"bag-78-16009910202-e1","p":"/images/web-products/bag-78-16009910202-e1.jpg","n":"拼接包","c":"包袋","s":"单肩包","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p16009910.html","b":2},
  {"k":"bag-79-16268810626-e1","p":"/images/web-products/bag-79-16268810626-e1.jpg","n":"尼龙购物包","c":"包袋","s":"托特包","o":"其他","y":"休闲/百搭","e":"四季","u":"https://www.zara.com/cn/zh/product-p16268810.html","b":2},
]

export const WEB_PRODUCTS = ROWS.map((row) => ({
  key: row.k,
  path: row.p,
  name: row.n,
  category: row.c,
  subCategory: row.s,
  color: row.o,
  style: row.y,
  season: row.e,
  sourcePage: row.u,
  batch: row.b,
  source: 'zara-cn-product',
  review: 'approved',
  license: 'ZARA/Inditex 品牌版权所有 · 仅课堂原型内部演示，不可商用或再分发',
}))

const BY_KEY = new Map(WEB_PRODUCTS.map((asset) => [asset.key, asset]))

export function webProductByKey(key) {
  return BY_KEY.get(key) || null
}

// 稳定 hash：同一 item 永远匹配到同一张图，刷新不会跳图。
function stableHash(text) {
  let hash = 2166136261
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return Math.abs(hash >>> 0)
}

function normalizeColor(color) {
  if (!color || color === '其他' || color === '以图片为准') return ''
  return String(color).replace(/色|海军|藏青/g, (m) => (m === '海军' || m === '藏青' ? '蓝' : ''))
}

// 按品类 → 细类关键词 → 颜色做确定性匹配。
// 匹配不到的品类返回 null，交由上层用品类示意图兜底，绝不随机取图。
export function matchWebProduct(item) {
  if (!item) return null
  const category = String(item.category || '')
  if (!category) return null
  const inCategory = WEB_PRODUCTS.filter((asset) => asset.category === category)
  if (!inCategory.length) return null

  const sub = String(item.subCategory || '')
  const color = normalizeColor(item.color)
  const seed = stableHash(String(item.id || item.productId || item.name || category))

  const score = (asset) => {
    let value = 0
    if (sub && asset.subCategory === sub) value += 8
    else if (sub && (asset.subCategory.includes(sub) || sub.includes(asset.subCategory))) value += 5
    else if (sub && asset.name.includes(sub.replace(/裤|裙|衫|鞋|包/g, ''))) value += 2
    if (color && asset.color.includes(color)) value += 4
    if (item.name && asset.name.includes(String(item.name).slice(0, 2))) value += 1
    return value
  }

  let best = -1
  let pool = []
  inCategory.forEach((asset) => {
    const value = score(asset)
    if (value > best) {
      best = value
      pool = [asset]
    } else if (value === best) {
      pool.push(asset)
    }
  })
  if (!pool.length) return null
  return pool[seed % pool.length]
}

// 素材管理页展示用：全部已审核真实商品图。
export function allWebProducts() {
  return WEB_PRODUCTS
}
