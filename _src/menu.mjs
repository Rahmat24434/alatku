// Masakan rumahan untuk perencana menu. Takaran untuk 4 orang. Baris: nama | jenis (L lauk, S sayur, T takjil, H sahur) | bahan utama | biaya 1-3 | menit | ciri (p pedas, s santan, g goreng) | bahan (nama:jumlah:satuan) | cara ringkas
export const MENU = `
Ayam goreng lengkuas|L|ayam|2|50|g|ayam:1:ekor;lengkuas:100:g|Ungkep ayam dengan bumbu kuning dan lengkuas parut sampai empuk, lalu goreng sampai kecokelatan. Goreng juga sisa lengkuasnya untuk taburan.
Ayam kecap|L|ayam|2|40||ayam:1:ekor;kecap manis:6:sdm;bawang bombai:1:buah;tomat:1:buah|Tumis bawang, masukkan ayam sampai berubah warna. Tuang kecap dan air, masak sampai kuahnya mengental.
Ayam suwir pedas|L|ayam|2|40|p|dada ayam:500:g;cabai merah:8:buah;daun jeruk:4:lembar|Rebus ayam lalu suwir. Tumis cabai halus dan daun jeruk sampai harum, masukkan ayam, masak sampai meresap.
Semur ayam kentang|L|ayam|2|45||ayam:1:ekor;kentang:3:buah;kecap manis:5:sdm;tomat:1:buah|Tumis bumbu semur, masukkan ayam, kentang goreng, dan kecap. Masak dengan api kecil sampai empuk.
Opor ayam|L|ayam|3|60|s|ayam:1:ekor;santan:600:ml;serai:2:batang|Tumis bumbu putih, masukkan ayam dan santan encer. Masak sampai empuk, lalu tuang santan kental sambil diaduk.
Soto ayam|L|ayam|2|60||ayam:500:g;soun:1:bungkus;tauge:150:g;telur:4:butir;jeruk nipis:2:buah|Rebus ayam dengan bumbu kuning, lalu suwir. Sajikan kuahnya dengan soun, tauge, telur rebus, dan perasan jeruk nipis.
Ayam geprek|L|ayam|2|40|pg|dada ayam:500:g;tepung bumbu:150:g;cabai rawit:15:buah|Goreng ayam bertepung sampai renyah. Ulek cabai, bawang putih, dan garam, siram sedikit minyak panas, lalu geprek ayam di atasnya.
Sup ayam jahe|L|ayam|2|40||ayam:500:g;wortel:2:buah;kentang:2:buah;daun bawang:2:batang|Rebus ayam dengan jahe dan bawang putih. Masukkan wortel dan kentang, bumbui, masak sampai empuk.
Ayam saus tiram|L|ayam|2|25||dada ayam:500:g;saus tiram:3:sdm;paprika:1:buah;bawang bombai:1:buah|Tumis bawang bombai dan ayam potong dadu sampai matang. Masukkan paprika dan saus tiram, aduk sebentar.
Rica-rica ayam|L|ayam|2|45|p|ayam:1:ekor;cabai merah:10:buah;kemangi:1:ikat;daun jeruk:4:lembar|Tumis bumbu rica sampai matang, masukkan ayam dan sedikit air. Masak sampai kering, lalu taburi kemangi.
Hati ampela balado|L|ayam|1|35|p|hati ampela:500:g;cabai merah:10:buah;tomat:1:buah|Rebus hati ampela, buang airnya, lalu goreng sebentar. Masak bersama bumbu balado.
Ikan goreng sambal|L|ikan|2|30|pg|ikan segar:4:ekor;cabai merah:8:buah;tomat:2:buah;jeruk nipis:1:buah|Lumuri ikan dengan jeruk nipis, kunyit, dan garam. Goreng garing, sajikan dengan sambal tomat.
Pindang ikan patin|L|ikan|2|40|p|ikan patin:1:kg;nanas:0.5:buah;kemangi:1:ikat;tomat:2:buah|Rebus bumbu pindang dan nanas, masukkan ikan. Masak sampai matang, taburi kemangi.
Ikan kuah kuning|L|ikan|2|35||ikan tongkol:700:g;belimbing wuluh:5:buah;kemangi:1:ikat|Tumis bumbu kuning, tuang air dan belimbing wuluh. Masukkan ikan, masak sampai matang.
Ikan bakar kecap|L|ikan|2|40||ikan nila:4:ekor;kecap manis:5:sdm;jeruk nipis:1:buah|Rendam ikan dengan bumbu halus dan kecap. Bakar di wajan antilengket sambil diolesi bumbu.
Pepes ikan kemangi|L|ikan|2|60|p|ikan mas:4:ekor;kemangi:2:ikat;daun pisang:1:lembar;tomat:2:buah|Balur ikan dengan bumbu halus, tomat, dan kemangi. Bungkus daun pisang, lalu kukus 45 menit.
Sarden pedas|L|ikan|1|15|p|sarden kaleng:2:kaleng;cabai rawit:8:buah;bawang bombai:1:buah|Tumis bawang bombai dan cabai, masukkan sarden dengan sedikit air. Masak sampai mendidih.
Tongkol suwir balado|L|ikan|1|30|p|ikan tongkol:500:g;cabai merah:10:buah;daun jeruk:4:lembar|Suwir tongkol yang sudah dikukus. Masak dengan bumbu balado sampai kering.
Ikan asin sambal hijau|L|ikan|1|25|pg|ikan asin:200:g;cabai hijau:12:buah;tomat hijau:2:buah|Goreng ikan asin. Tumis cabai hijau dan tomat hijau yang diulek kasar, lalu campurkan.
Bandeng presto goreng telur|L|ikan|2|15|g|bandeng presto:2:ekor;telur:2:butir|Celup bandeng ke telur kocok yang diberi garam, lalu goreng sampai keemasan.
Udang saus padang|L|udang|3|30|p|udang:500:g;saus tomat:4:sdm;telur:1:butir;cabai merah:6:buah|Tumis bumbu halus, masukkan saus dan udang. Tuang telur kocok, aduk sampai kuah mengental.
Udang tahu saus tiram|L|udang|2|25||udang:250:g;tahu putih:4:buah;saus tiram:2:sdm;daun bawang:2:batang|Goreng tahu sebentar. Tumis bawang putih dan udang, masukkan tahu dan saus tiram.
Cumi cabai hijau|L|udang|3|30|p|cumi:500:g;cabai hijau:10:buah;tomat hijau:2:buah|Tumis cabai hijau, masukkan cumi. Masak sebentar saja supaya tidak alot.
Rendang daging|L|daging|3|180|sp|daging sapi:500:g;santan:1000:ml;cabai merah:15:buah;serai:3:batang|Masak santan dengan bumbu halus sampai mendidih. Masukkan daging, masak dengan api kecil sambil diaduk sampai kering.
Semur daging|L|daging|3|90||daging sapi:500:g;kecap manis:6:sdm;kentang:2:buah|Tumis bumbu, masukkan daging, kecap, dan air. Masak dengan api kecil sampai empuk.
Tumis daging lada hitam|L|daging|3|30||daging sapi:400:g;paprika:1:buah;bawang bombai:1:buah;saus tiram:3:sdm|Iris tipis daging melawan serat. Tumis cepat dengan bawang bombai, paprika, saus tiram, dan lada hitam.
Sop daging sapi|L|daging|3|90||daging sapi:500:g;wortel:2:buah;kentang:2:buah;seledri:1:ikat|Rebus daging sampai empuk. Masukkan sayuran, bumbui dengan pala, merica, dan garam.
Bola daging kuah|L|daging|2|40||daging giling:400:g;tahu putih:2:buah;sawi:1:ikat;telur:1:butir|Campur daging, tahu, telur, dan bumbu, bulatkan. Rebus dalam kaldu bersama sawi.
Telur balado|L|telur|1|30|p|telur:8:butir;cabai merah:10:buah;tomat:1:buah|Rebus telur, kupas, lalu goreng sebentar. Masak dengan bumbu balado.
Telur dadar padang|L|telur|1|15|pg|telur:5:butir;daun bawang:3:batang;cabai merah:3:buah|Kocok telur dengan bumbu halus dan daun bawang. Goreng tebal dengan api kecil sampai pinggirnya renyah.
Telur kecap|L|telur|1|20||telur:6:butir;kecap manis:4:sdm;tomat:1:buah|Goreng telur mata sapi. Tumis bawang dan tomat, tuang kecap dan air, masukkan telurnya.
Fuyunghai|L|telur|1|30|g|telur:5:butir;kol:150:g;wortel:1:buah;saus tomat:5:sdm|Goreng adonan telur dan sayur. Siram dengan saus asam manis.
Tahu telur bumbu kacang|L|telur|1|30|g|tahu putih:6:buah;telur:4:butir;kacang tanah:100:g;tauge:100:g|Goreng tahu bersama telur kocok. Siram bumbu kacang, beri tauge rebus.
Orak-arik telur sayur|L|telur|1|15||telur:4:butir;wortel:1:buah;kol:150:g;daun bawang:2:batang|Tumis bawang putih dan sayuran, sisihkan di pinggir wajan. Masukkan telur, aduk sampai matang.
Tempe orek basah|L|tempe|1|25||tempe:2:papan;kecap manis:4:sdm;cabai merah:3:buah|Goreng setengah matang tempe potong dadu. Tumis bumbu, masukkan tempe dan kecap, aduk rata.
Tempe goreng sambal bawang|L|tempe|1|20|pg|tempe:2:papan;cabai rawit:15:buah|Rendam tempe dalam air bawang putih dan garam, lalu goreng. Sajikan dengan sambal bawang.
Tahu isi sayur|L|tahu|1|35|g|tahu goreng:12:buah;wortel:1:buah;tauge:100:g;tepung terigu:150:g|Isi tahu dengan tumisan sayur, celup ke adonan tepung, lalu goreng.
Tahu bacem dan tempe bacem|L|tempe|1|60||tahu putih:6:buah;tempe:1:papan;air kelapa:500:ml;gula merah:75:g|Rebus tahu dan tempe dengan air kelapa, gula merah, dan ketumbar sampai airnya habis. Goreng sebentar.
Semur tahu kentang|L|tahu|1|35||tahu putih:8:buah;kentang:3:buah;kecap manis:5:sdm|Goreng tahu dan kentang, lalu masak dalam bumbu semur sampai kuahnya mengental.
Perkedel kentang|L|kentang|1|45|g|kentang:5:buah;daging giling:100:g;telur:2:butir;seledri:1:ikat|Haluskan kentang goreng, campur daging tumis dan bumbu. Bentuk, celup telur, lalu goreng.
Terung balado|L|terung|1|25|pg|terung:4:buah;cabai merah:10:buah;tomat:1:buah|Goreng terung sebentar, lalu siram bumbu balado yang sudah ditumis.
Gulai tempe tahu|L|tempe|1|35|s|tempe:1:papan;tahu putih:5:buah;santan:500:ml;daun kunyit:1:lembar|Tumis bumbu gulai, tuang santan. Masukkan tempe dan tahu, masak sambil diaduk pelan.
Ayam bakar madu|L|ayam|2|60||ayam:1:ekor;madu:3:sdm;kecap manis:3:sdm|Ungkep ayam sampai empuk. Bakar sambil diolesi campuran madu, kecap, dan sisa bumbu.
Bakwan jagung|L|jagung|1|30|g|jagung manis:4:buah;telur:1:butir;tepung terigu:100:g;daun bawang:2:batang|Campur jagung sisir, telur, tepung, dan bumbu. Goreng sesendok demi sesendok.
Sayur bening bayam jagung|S|bayam|1|15||bayam:2:ikat;jagung manis:2:buah;temu kunci:1:ruas|Rebus jagung dengan bawang merah iris dan temu kunci. Masukkan bayam terakhir, beri garam dan sedikit gula.
Sayur asem|S|kacang panjang|1|40||kacang panjang:1:ikat;jagung manis:2:buah;labu siam:1:buah;melinjo:50:g;asam jawa:30:g|Rebus bumbu, jagung, dan melinjo. Masukkan sayuran lain, beri air asam, garam, dan gula merah.
Sayur lodeh|S|labu siam|1|35|s|labu siam:1:buah;terung:1:buah;kacang panjang:0.5:ikat;tempe:0.5:papan;santan:600:ml|Tumis bumbu, tuang santan encer dan sayuran yang keras dulu. Masukkan santan kental terakhir.
Tumis kangkung|S|kangkung|1|10|p|kangkung:2:ikat;cabai rawit:5:buah;saus tiram:1:sdm|Tumis bawang dan cabai dengan api besar. Masukkan kangkung dan saus tiram, aduk sebentar.
Capcay|S|sawi|2|25||sawi putih:0.5:buah;wortel:2:buah;brokoli:1:buah;bakso:8:buah;jagung muda:6:buah|Tumis bawang putih dan bakso, masukkan sayuran keras lalu yang lunak. Kentalkan dengan larutan maizena.
Sup sayur bakso|S|wortel|1|25||wortel:2:buah;kentang:2:buah;kol:150:g;bakso:10:buah;daun bawang:2:batang|Rebus wortel dan kentang dalam kaldu, masukkan bakso dan kol. Beri merica dan garam.
Tumis buncis wortel|S|buncis|1|15||buncis:250:g;wortel:2:buah;saus tiram:1:sdm|Tumis bawang putih, masukkan wortel dan buncis. Beri saus tiram dan sedikit air.
Tumis tauge tahu|S|tauge|1|15||tauge:250:g;tahu putih:4:buah;daun bawang:2:batang|Goreng tahu. Tumis bawang, masukkan tahu dan tauge, aduk cepat supaya tetap renyah.
Tumis kacang panjang tempe|S|kacang panjang|1|20|p|kacang panjang:1:ikat;tempe:0.5:papan;cabai merah:3:buah|Tumis bumbu, masukkan tempe goreng dan kacang panjang. Beri kecap sedikit.
Urap sayur|S|bayam|1|35||bayam:1:ikat;tauge:150:g;kacang panjang:0.5:ikat;kelapa parut:0.5:butir|Kukus kelapa parut berbumbu. Campurkan dengan sayuran rebus saat akan disajikan.
Sayur sop kembang kol|S|kembang kol|1|25||kembang kol:1:buah;wortel:2:buah;makaroni:50:g;seledri:1:ikat|Rebus kaldu, masukkan wortel, makaroni, lalu kembang kol. Taburi seledri.
Tumis sawi putih telur|S|sawi|1|15||sawi putih:0.5:buah;telur:2:butir;wortel:1:buah|Buat orak-arik telur, sisihkan. Tumis sawi dan wortel, masukkan telur.
Gulai daun singkong|S|daun singkong|1|40|s|daun singkong:2:ikat;santan:500:ml;ikan teri:50:g|Rebus daun singkong sampai empuk. Masak dengan bumbu gulai, teri, dan santan.
Bobor bayam|S|bayam|1|20|s|bayam:2:ikat;santan:500:ml;labu siam:1:buah|Rebus santan dengan bumbu halus dan kencur. Masukkan labu lalu bayam.
Oseng labu siam|S|labu siam|1|20|p|labu siam:2:buah;udang rebon:25:g;cabai merah:3:buah|Remas labu iris dengan garam, bilas. Tumis bumbu dan rebon, masukkan labu.
Tumis brokoli bawang putih|S|brokoli|2|15||brokoli:2:buah;wortel:1:buah;saus tiram:1:sdm|Rebus brokoli sebentar. Tumis banyak bawang putih, masukkan brokoli dan saus tiram.
Pecel sayur|S|kacang panjang|1|30|p|kacang panjang:0.5:ikat;tauge:150:g;bayam:1:ikat;kacang tanah:200:g|Rebus sayuran. Siram dengan bumbu kacang yang dicairkan air hangat.
Sayur nangka muda|S|nangka muda|1|60|s|nangka muda:500:g;santan:600:ml;kacang panjang:0.5:ikat|Rebus nangka sampai empuk, masak dengan bumbu gulai dan santan.
Tumis jamur tiram|S|jamur|1|15||jamur tiram:300:g;cabai merah:3:buah;daun bawang:2:batang|Suwir jamur, peras airnya. Tumis bawang dan cabai, masukkan jamur, beri merica.
Tumis pare teri|S|pare|1|20|p|pare:2:buah;ikan teri:50:g;cabai merah:4:buah|Remas pare iris dengan garam lalu bilas. Tumis bumbu dan teri, masukkan pare.
Sayur gambas telur|S|gambas|1|20||gambas:2:buah;telur:2:butir;soun:0.5:bungkus|Tumis bawang, tuang air, masukkan gambas dan soun. Masukkan telur kocok sambil diaduk.
Sup jagung telur|S|jagung|1|20||jagung manis:3:buah;telur:2:butir;daun bawang:1:batang|Rebus jagung sisir dalam kaldu. Kentalkan dengan maizena, tuang telur kocok perlahan.
Tumis daun pepaya teri|S|daun pepaya|1|35|p|daun pepaya:2:ikat;ikan teri:50:g;cabai merah:5:buah|Rebus daun pepaya dengan daun jambu supaya tidak pahit, peras. Tumis dengan bumbu dan teri.
Gangan waluh|S|labu kuning|1|30|s|labu kuning:500:g;kacang panjang:0.5:ikat;santan:500:ml|Rebus labu dengan bumbu dan santan encer. Masukkan kacang panjang dan santan kental.
Kolak pisang|T|pisang|1|25|s|pisang kepok:8:buah;santan:600:ml;gula merah:150:g;daun pandan:2:lembar|Rebus gula merah, pandan, dan santan sambil diaduk. Masukkan pisang, masak sampai empuk.
Kolak ubi|T|ubi|1|30|s|ubi jalar:500:g;santan:600:ml;gula merah:150:g;daun pandan:2:lembar|Rebus ubi potong dalam air gula merah sampai empuk, lalu tuang santan.
Es buah|T|buah|2|15||semangka:0.25:buah;melon:0.25:buah;nata de coco:1:bungkus;sirop:100:ml|Potong buah, campur nata de coco, sirop, susu, dan es batu.
Bubur kacang hijau|T|kacang hijau|1|45|s|kacang hijau:250:g;gula merah:125:g;santan:300:ml;jahe:1:ruas|Rebus kacang hijau dengan jahe sampai pecah. Masukkan gula merah, sajikan dengan santan.
Es cendol|T|tepung|1|40|s|tepung beras:100:g;tepung hunkwe:50:g;daun pandan:6:lembar;gula merah:200:g;santan:500:ml|Masak adonan tepung dan air pandan sampai kental, saring ke air es. Sajikan dengan gula merah cair dan santan.
Pisang goreng|T|pisang|1|20|g|pisang kepok:8:buah;tepung terigu:150:g;tepung beras:2:sdm|Celup pisang ke adonan tepung yang agak kental, goreng sampai keemasan.
Bakwan sayur|T|kol|1|25|g|kol:200:g;wortel:2:buah;tepung terigu:200:g;daun bawang:2:batang|Campur sayuran iris dengan adonan tepung berbumbu. Goreng dengan minyak panas.
Risoles|T|tepung|2|60|g|tepung terigu:200:g;telur:2:butir;ayam:200:g;wortel:2:buah;tepung panir:150:g|Buat kulit dadar tipis, isi dengan ragu ayam sayur. Gulung, balur panir, lalu goreng.
Es kuwut|T|melon|1|15||kelapa muda:1:butir;melon:0.25:buah;selasih:1:sdm;jeruk nipis:2:buah;sirop melon:80:ml|Serut kelapa dan melon, campur selasih, sirop, perasan jeruk nipis, dan air kelapa.
Biji salak|T|ubi|1|45|s|ubi jalar:400:g;tepung tapioka:100:g;gula merah:200:g;santan:250:ml|Bulatkan adonan ubi kukus dan tapioka, rebus sampai mengapung. Masak dalam kuah gula merah.
Puding cokelat|T|agar|1|20||agar-agar cokelat:1:bungkus;susu cair:700:ml;gula pasir:100:g|Masak semua bahan sampai mendidih sambil diaduk. Tuang ke cetakan dan dinginkan.
Es timun serut|T|timun|1|10||timun:2:buah;sirop melon:100:ml;selasih:1:sdm;jeruk nipis:1:buah|Serut timun, campur sirop, selasih, jeruk nipis, dan es batu.
Kurma dan susu|T|kurma|2|5||kurma:12:butir;susu cair:800:ml|Rendam atau blender kurma dengan susu, sajikan dingin.
Tahu isi pedas|T|tahu|1|30|pg|tahu goreng:12:buah;tauge:150:g;cabai rawit:8:buah;tepung terigu:150:g|Tumis tauge pedas, isikan ke tahu. Celup adonan tepung, lalu goreng.
Lumpia sayur|T|rebung|2|45|g|kulit lumpia:12:lembar;tauge:150:g;wortel:2:buah;telur:2:butir|Tumis isian sampai kering. Gulung dengan kulit lumpia, rekatkan dengan putih telur, lalu goreng.
Es cincau susu|T|cincau|1|10||cincau hitam:300:g;susu kental manis:4:sdm;gula merah:75:g|Potong cincau, siram gula merah cair dan susu, beri es batu.
Bubur sumsum|T|tepung|1|25|s|tepung beras:125:g;santan:700:ml;gula merah:150:g;daun pandan:2:lembar|Aduk tepung beras dan santan di atas api kecil sampai meletup. Siram gula merah cair.
Pastel isi sayur|T|kentang|2|60|g|tepung terigu:300:g;kentang:2:buah;wortel:2:buah;telur:2:butir|Isi kulit pastel dengan tumisan kentang, wortel, dan telur rebus. Pilin pinggirnya, goreng.
Selada buah|T|buah|2|15||apel:2:buah;melon:0.25:buah;anggur:200:g;mayones:4:sdm;susu kental manis:4:sdm|Potong buah, campur dengan mayones dan susu, taburi keju parut.
Wadai bingka kentang|T|kentang|2|60|s|kentang:500:g;telur:4:butir;santan:400:ml;gula pasir:200:g;tepung terigu:75:g|Haluskan kentang kukus, campur semua bahan, saring. Panggang sampai atasnya berwarna cokelat.
Nasi goreng telur|H|telur|1|15||nasi putih:4:piring;telur:4:butir;kecap manis:2:sdm;daun bawang:2:batang|Tumis bumbu, masukkan telur dan nasi. Beri kecap, aduk dengan api besar.
Telur ceplok dan tumis buncis|H|telur|1|15||telur:4:butir;buncis:200:g|Tumis buncis dengan bawang putih, sajikan dengan telur ceplok.
Sup telur tomat|H|telur|1|12||telur:3:butir;tomat:3:buah;daun bawang:1:batang|Tumis bawang dan tomat, tuang air. Setelah mendidih, masukkan telur kocok.
Ayam ungkep goreng|H|ayam|2|10|g|ayam ungkep:8:potong;timun:1:buah|Siapkan ayam ungkep sejak malam. Saat sahur tinggal digoreng.
Rendang siap hangatkan|H|daging|3|10|sp|rendang matang:8:potong;daun singkong:1:ikat|Hangatkan rendang yang sudah dimasak, sajikan dengan daun singkong rebus.
Omelet sayur|H|telur|1|12|g|telur:5:butir;bayam:1:ikat;tomat:1:buah|Kocok telur dengan bayam iris dan tomat, goreng dengan api kecil.
Sarden dan telur rebus|H|ikan|1|12|p|sarden kaleng:1:kaleng;telur:4:butir|Panaskan sarden dengan bawang dan cabai, sajikan dengan telur rebus.
Roti isi telur|H|telur|1|10||roti tawar:8:lembar;telur:4:butir;timun:1:buah;susu cair:800:ml|Isi roti dengan telur dadar dan timun, sajikan dengan susu.
Oatmeal pisang|H|oat|2|8||oat:200:g;susu cair:800:ml;pisang ambon:4:buah|Masak oat dengan susu sampai lembut, beri potongan pisang.
Mi rebus sayur telur|H|mi|1|12||mi telur:4:keping;telur:4:butir;sawi:1:ikat;bakso:8:buah|Rebus mi dan sawi, sajikan dengan kaldu, telur, dan bakso.
Bubur ayam|H|ayam|2|30||beras:200:g;ayam:250:g;daun bawang:2:batang;kecap asin:2:sdm|Masak beras menjadi bubur sejak malam, hangatkan saat sahur dan beri suwiran ayam.
Tempe kering dan telur|H|tempe|1|10|p|tempe kering:200:g;telur:4:butir;timun:1:buah|Tempe kering tahan berhari-hari. Sajikan dengan telur dadar dan timun.
Tumis tahu sawi|H|tahu|1|15||tahu putih:5:buah;sawi:2:ikat;saus tiram:1:sdm|Tumis bawang putih, masukkan tahu dan sawi, beri saus tiram.
Ikan goreng dan lalapan|H|ikan|2|15|g|ikan segar:4:ekor;timun:1:buah;kemangi:1:ikat|Bumbui ikan sejak malam, goreng saat sahur, sajikan dengan lalapan.
Sup sosis makaroni|H|sosis|2|18||sosis:6:buah;makaroni:100:g;wortel:1:buah;seledri:1:ikat|Rebus wortel dan makaroni, masukkan sosis, beri merica.
Nasi uduk telur|H|telur|1|15|s|beras:400:g;santan:400:ml;telur:4:butir;timun:1:buah|Masak nasi uduk di penanak nasi sejak malam. Sajikan dengan telur dadar dan timun.
`.trim().split('\n').map((b) => { const [n, j, u, c, m, k, bh, cr] = b.split('|'); return { n, j, u, c: +c, m: +m, k, b: bh.split(';').map((x) => { const [a, q, s] = x.split(':'); return [a, +q, s]; }), r: cr }; });
