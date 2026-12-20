/* ============================================================================
   import-and-tire-data.js — 수입차 60종 + 전 차종 오일 권장규격/보유오일 매칭
                             + 3사 현행 타이어(가성비·고급형·프리미엄·EV전용) 기표가
   · 오토오아시스 롯데마트 장유점 (2026-12-18)
   · 기존 data.js / parts-and-cars-patch.js 뒤에 로드되어 window.EO_EXT 제공
   ============================================================================ */
(function(){
  var DATA = {"updated":"2026-12-18","tireUpdated":"2026-12","importLabor":50000,"importFilterIncl":20000,"importAirIncl":20000,"importPartsNote":"에프터마켓 오일필터(20,000) + 에어크리너(20,000) 합계 40,000원 (부가세 포함)","importOils":[{"id":"imp-kixx-gas","n":"킥스 클래식 가솔린 5W-30 (API SP)","v":"5W-30","f":["가솔린"],"d":false,"p":11300,"incl":12430,"tag":"실속 가솔린"},{"id":"imp-kixx-dsl","n":"킥스 클래식 디젤 5W-30 (ACEA C3)","v":"5W-30","f":["디젤"],"d":false,"p":12500,"incl":13750,"tag":"실속 디젤"},{"id":"imp-gtx","n":"캐스트롤 GTX 5W-30 (API SP·C2/C3)","v":"5W-30","f":["가솔린","디젤"],"d":true,"p":13700,"incl":15070,"tag":"가성비 합성"},{"id":"imp-kixx-hyb","n":"킥스 하이브리드 0W-20 (API SP·GF-6A)","v":"0W-20","f":["하이브리드"],"d":false,"p":15400,"incl":16940,"tag":"하이브리드 전용"},{"id":"imp-aop1","n":"a/O P1 5W-30 (A3/B4 · C2/C3)","v":"5W-30","f":["가솔린","디젤"],"d":true,"p":15600,"incl":17160,"tag":"수입차 표준"},{"id":"imp-edge","n":"캐스트롤 엣지 (5W-30 LL · 0W-20 C5)","v":"5W-30 / 0W-20","f":["가솔린","디젤","하이브리드"],"d":true,"p":21100,"incl":23210,"tag":"유럽차 프리미엄"}],"importCars":[{"id":"v01","isImport":true,"m":"메르세데스-벤츠","n":"A클래스 / CLA / GLA (W176/C117/X156) · 2.0 가솔린 (M270)","dn":"A클래스 / CLA / GLA (W176/C117/X156)","eng":"2.0 가솔린 (M270)","yr":"2013~2019","fu":"g","fuelLabel":"가솔린","l":5.6,"t":"수입차","spec":"MB 229.5","visc":"5W-40 / 5W-30","recOilId":"imp-aop1","recNote":"a/O P1 A3/B4 5W-30 권장 (A200/A220/CLA250/GLA250)","classicType":"gas","aliases":"벤츠 A클 CLA GLA A200 A220 CLA250 GLA250 W176 C117 X156","tireType":"sedan","tires":[{"inch":17,"size":"225/45R17","trim":"A·CLA 기본"},{"inch":18,"size":"225/40R18","trim":"A·CLA AMG라인"},{"inch":18,"size":"235/50R18","trim":"GLA 순정"}],"rearNote":""},{"id":"v02","isImport":true,"m":"메르세데스-벤츠","n":"A클래스 / CLA / GLB (W177/C118/X247) · 2.0 가솔린 (M260)","dn":"A클래스 / CLA / GLB (W177/C118/X247)","eng":"2.0 가솔린 (M260)","yr":"2019~2026","fu":"g","fuelLabel":"가솔린","l":5.6,"t":"수입차","spec":"MB 229.51·52","visc":"5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL (A220/A250/GLB250)","classicType":"dsl","aliases":"벤츠 A클 CLA GLB A220 A250 GLB250 W177 C118 X247","tireType":"sedan","tires":[{"inch":17,"size":"205/55R17","trim":"A클래스 기본"},{"inch":18,"size":"225/45R18","trim":"A·CLA AMG라인"},{"inch":19,"size":"235/50R19","trim":"GLB 순정"}],"rearNote":""},{"id":"v03","isImport":true,"m":"메르세데스-벤츠","n":"C클래스 (W204) · 1.8·2.0 가솔린 (M271)","dn":"C클래스 (W204)","eng":"1.8·2.0 가솔린 (M271)","yr":"2011~2014","fu":"g","fuelLabel":"가솔린","l":5.5,"t":"수입차","spec":"MB 229.5","visc":"5W-40 / 5W-30","recOilId":"imp-aop1","recNote":"a/O P1 A3/B4 5W-30 권장 (C200 CGI)","classicType":"gas","aliases":"벤츠 C클 C200 W204","tireType":"sedan","tires":[{"inch":17,"size":"225/45R17","trim":"C200 기본"},{"inch":18,"size":"225/40R18","trim":"아방가르드·스포츠"}],"rearNote":"후륜 이종(245/40R17·255/35R18) 트림 있음"},{"id":"v04","isImport":true,"m":"메르세데스-벤츠","n":"C클래스 (W205) · 2.0 가솔린 (M274)","dn":"C클래스 (W205)","eng":"2.0 가솔린 (M274)","yr":"2014~2021","fu":"g","fuelLabel":"가솔린","l":7.0,"t":"수입차","spec":"MB 229.5","visc":"5W-40 / 5W-30","recOilId":"imp-aop1","recNote":"a/O P1 A3/B4 5W-30 권장 (C200, 4MATIC은 6.5L)","classicType":"gas","aliases":"벤츠 C클 C200 W205","tireType":"sedan","tires":[{"inch":17,"size":"225/50R17","trim":"C200 기본"},{"inch":18,"size":"225/45R18","trim":"아방가르드·AMG"}],"rearNote":"AMG라인 후륜 245/40R18 확인"},{"id":"v05","isImport":true,"m":"메르세데스-벤츠","n":"C클래스 (W206) · 2.0 가솔린 MHEV (M254)","dn":"C클래스 (W206)","eng":"2.0 가솔린 MHEV (M254)","yr":"2022~2026","fu":"g","fuelLabel":"MHEV","l":6.5,"t":"수입차","spec":"MB 229.71","visc":"0W-20","recOilId":"imp-edge","recNote":"EDGE 0W-20 C5 (MB 229.71 정식승인, C200/C300)","classicType":"gas","aliases":"벤츠 C클 C200 C300 W206 신형 C5","tireType":"sedan","tires":[{"inch":18,"size":"225/45R18","trim":"C200 아방가르드"},{"inch":19,"size":"225/40R19","trim":"C300 AMG라인"}],"rearNote":"후륜 이종(245/40R18·255/35R19) 확인"},{"id":"v06","isImport":true,"m":"메르세데스-벤츠","n":"C / E / GLC 220d (W205/W212/X253) · 2.1 디젤 (OM651)","dn":"C / E / GLC 220d (W205/W212/X253)","eng":"2.1 디젤 (OM651)","yr":"2011~2018","fu":"d","fuelLabel":"디젤","l":6.5,"t":"수입차","spec":"MB 229.51·52","visc":"5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL (220CDI/220d/250d)","classicType":"dsl","aliases":"벤츠 C220d E220d GLC220d 220CDI 250d W205 W212 X253 OM651","tireType":"sedan","tires":[{"inch":17,"size":"225/50R17","trim":"C220d"},{"inch":18,"size":"245/45R18","trim":"E220d"},{"inch":19,"size":"235/55R19","trim":"GLC220d"}],"rearNote":"차종(C/E/GLC)에 따라 휠 규격 선택"},{"id":"v07","isImport":true,"m":"메르세데스-벤츠","n":"C / E / GLC 220d (W205/W213/X253) · 2.0 디젤 (OM654)","dn":"C / E / GLC 220d (W205/W213/X253)","eng":"2.0 디젤 (OM654)","yr":"2016~2026","fu":"d","fuelLabel":"디젤","l":6.3,"t":"수입차","spec":"MB 229.52","visc":"5W-30 / 0W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL·0W-30 C2/C3","classicType":"dsl","aliases":"벤츠 C220d E220d GLC220d W205 W213 X253 OM654","tireType":"sedan","tires":[{"inch":18,"size":"245/45R18","trim":"E220d 기본"},{"inch":19,"size":"245/40R19","trim":"E220d AMG"},{"inch":19,"size":"235/55R19","trim":"GLC220d"},{"inch":18,"size":"225/45R18","trim":"C220d"}],"rearNote":"E AMG 후륜 275/35R19 확인"},{"id":"v08","isImport":true,"m":"메르세데스-벤츠","n":"E클래스 (W212) · 2.0 가솔린 (M271/M274)","dn":"E클래스 (W212)","eng":"2.0 가솔린 (M271/M274)","yr":"2011~2016","fu":"g","fuelLabel":"가솔린","l":5.5,"t":"수입차","spec":"MB 229.5","visc":"5W-40 / 5W-30","recOilId":"imp-aop1","recNote":"a/O P1 A3/B4 5W-30 권장 (E200/E250)","classicType":"gas","aliases":"벤츠 E클 E200 E250 W212","tireType":"sedan","tires":[{"inch":17,"size":"245/45R17","trim":"E200·E250 기본"},{"inch":18,"size":"245/40R18","trim":"아방가르드"}],"rearNote":""},{"id":"v09","isImport":true,"m":"메르세데스-벤츠","n":"E클래스 (W212) · 3.0·3.5 가솔린 (M276)","dn":"E클래스 (W212)","eng":"3.0·3.5 가솔린 (M276)","yr":"2011~2016","fu":"g","fuelLabel":"가솔린","l":6.5,"t":"수입차","spec":"MB 229.5","visc":"5W-40 / 5W-30","recOilId":"imp-aop1","recNote":"a/O P1 A3/B4 5W-30 권장 (E300/E350, M272는 8.0L)","classicType":"gas","aliases":"벤츠 E클 E300 E350 W212 M276","tireType":"sedan","tires":[{"inch":17,"size":"245/45R17","trim":"엘레강스"},{"inch":18,"size":"245/40R18","trim":"아방가르드"}],"rearNote":""},{"id":"v10","isImport":true,"m":"메르세데스-벤츠","n":"E클래스 (W213) · 2.0 가솔린 (M274/M264)","dn":"E클래스 (W213)","eng":"2.0 가솔린 (M274/M264)","yr":"2016~2023","fu":"g","fuelLabel":"가솔린","l":6.6,"t":"수입차","spec":"MB 229.5·52","visc":"5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL (E200/E250/E300/E350)","classicType":"gas","aliases":"벤츠 E클 E200 E250 E300 E350 W213","tireType":"sedan","tires":[{"inch":18,"size":"245/45R18","trim":"아방가르드·익스클루시브"},{"inch":19,"size":"245/40R19","trim":"AMG라인 전륜"}],"rearNote":"AMG라인 후륜 275/35R19 확인"},{"id":"v11","isImport":true,"m":"메르세데스-벤츠","n":"E300e / C300e PHEV (W213/W205) · 2.0 가솔린 PHEV (M274/M264)","dn":"E300e / C300e PHEV (W213/W205)","eng":"2.0 가솔린 PHEV (M274/M264)","yr":"2019~2024","fu":"h","fuelLabel":"PHEV","l":6.6,"t":"수입차","spec":"MB 229.52","visc":"5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL (플러그인 하이브리드)","classicType":"dsl","aliases":"벤츠 E300e C300e PHEV 플러그인 W213 W205","tireType":"sedan","tires":[{"inch":18,"size":"245/45R18","trim":"E300e 기본"},{"inch":19,"size":"245/40R19","trim":"E300e AMG"},{"inch":18,"size":"225/45R18","trim":"C300e"}],"rearNote":"후륜 이종 규격 확인"},{"id":"v12","isImport":true,"m":"메르세데스-벤츠","n":"E클래스 (W214) · 2.0 가솔린 MHEV (M254)","dn":"E클래스 (W214)","eng":"2.0 가솔린 MHEV (M254)","yr":"2024~2026","fu":"g","fuelLabel":"MHEV","l":6.5,"t":"수입차","spec":"MB 229.71","visc":"0W-20","recOilId":"imp-edge","recNote":"EDGE 0W-20 C5 (MB 229.71 정식승인, E200/E300 4MATIC)","classicType":"gas","aliases":"벤츠 E클 E200 E300 W214 신형 C5","tireType":"sedan","tires":[{"inch":18,"size":"225/55R18","trim":"E200 아방가르드"},{"inch":19,"size":"245/45R19","trim":"E300 익스클루시브"},{"inch":20,"size":"245/40R20","trim":"E300 AMG라인"}],"rearNote":"19·20인치 후륜 275/40R19·275/35R20"},{"id":"v13","isImport":true,"m":"메르세데스-벤츠","n":"E450 / CLS450 / GLE450 / S450 · 3.0 직렬6기통 가솔린 (M256)","dn":"E450 / CLS450 / GLE450 / S450","eng":"3.0 직렬6기통 가솔린 (M256)","yr":"2018~2026","fu":"g","fuelLabel":"MHEV","l":8.5,"t":"수입차","spec":"MB 229.52","visc":"0W-30 / 5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 0W-30 C2/C3·5W-30 LL","classicType":"dsl","aliases":"벤츠 E450 CLS450 GLE450 S450 M256","tireType":"sedan","tires":[{"inch":19,"size":"245/40R19","trim":"E450·CLS450"},{"inch":19,"size":"245/45R19","trim":"S450 기본"},{"inch":20,"size":"275/50R20","trim":"GLE450"}],"rearNote":"후륜 이종 규격(275/35R19·275/40R19) 확인"},{"id":"v14","isImport":true,"m":"메르세데스-벤츠","n":"S350d / GLE350d (W222/W166) · 3.0 V6 디젤 (OM642)","dn":"S350d / GLE350d (W222/W166)","eng":"3.0 V6 디젤 (OM642)","yr":"2013~2018","fu":"d","fuelLabel":"디젤","l":8.0,"t":"수입차","spec":"MB 229.51·52","visc":"5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL (구형 3.0 디젤)","classicType":"dsl","aliases":"벤츠 S클 S350d GLE350d W222 W166","tireType":"sedan","tires":[{"inch":19,"size":"245/45R19","trim":"S350d 전륜"},{"inch":20,"size":"265/45R20","trim":"GLE350d"}],"rearNote":"S클래스 후륜 275/40R19 확인"},{"id":"v15","isImport":true,"m":"메르세데스-벤츠","n":"S350d / S400d / CLS400d / GLE400d · 3.0 직렬6기통 디젤 (OM656)","dn":"S350d / S400d / CLS400d / GLE400d","eng":"3.0 직렬6기통 디젤 (OM656)","yr":"2018~2026","fu":"d","fuelLabel":"디젤","l":8.5,"t":"수입차","spec":"MB 229.52","visc":"5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL (신형 3.0 디젤)","classicType":"dsl","aliases":"벤츠 S클 S350d S400d CLS400d GLE400d OM656","tireType":"sedan","tires":[{"inch":19,"size":"245/45R19","trim":"S350d·S400d"},{"inch":20,"size":"255/40R20","trim":"S400d 20인치"},{"inch":20,"size":"275/50R20","trim":"GLE400d"}],"rearNote":"S클래스 후륜 275/40R19·285/35R20 확인"},{"id":"v16","isImport":true,"m":"메르세데스-벤츠","n":"S500 / S560 / S580 (W222/W223) · 4.0·4.7 V8 가솔린 (M278/M176)","dn":"S500 / S560 / S580 (W222/W223)","eng":"4.0·4.7 V8 가솔린 (M278/M176)","yr":"2013~2026","fu":"g","fuelLabel":"가솔린","l":8.5,"t":"수입차","spec":"MB 229.5·52","visc":"5W-40 / 5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL (4MATIC 기준 8.5~9.0L)","classicType":"gas","aliases":"벤츠 S클 S500 S560 S580 W222 W223","tireType":"sedan","tires":[{"inch":19,"size":"245/45R19","trim":"S500·S560"},{"inch":20,"size":"255/40R20","trim":"S580 20인치"}],"rearNote":"후륜 이종(275/40R19·285/35R20) 확인"},{"id":"v17","isImport":true,"m":"BMW","n":"3 / 5시리즈 / X3 (F30/F10/F25) · 2.0 가솔린 (N20)","dn":"3 / 5시리즈 / X3 (F30/F10/F25)","eng":"2.0 가솔린 (N20)","yr":"2011~2016","fu":"g","fuelLabel":"가솔린","l":5.0,"t":"수입차","spec":"BMW LL-01","visc":"5W-30","recOilId":"imp-aop1","recNote":"a/O P1 A3/B4 5W-30 권장 (320i/520i/528i)","classicType":"gas","aliases":"비엠 BMW 3시리즈 5시리즈 320i 520i 528i X3 F30 F10 F25 N20","tireType":"sedan","tires":[{"inch":17,"size":"225/50R17","trim":"320i 기본"},{"inch":17,"size":"225/55R17","trim":"520i·528i 기본"},{"inch":18,"size":"245/45R18","trim":"5시리즈 18인치"}],"rearNote":"X3 F25는 225/60R17·245/50R18"},{"id":"v18","isImport":true,"m":"BMW","n":"3 / 5시리즈 / X3 / X4 (G20/G30/G60/G01) · 2.0 가솔린 (B48)","dn":"3 / 5시리즈 / X3 / X4 (G20/G30/G60/G01)","eng":"2.0 가솔린 (B48)","yr":"2017~2026","fu":"g","fuelLabel":"가솔린","l":5.25,"t":"수입차","spec":"BMW LL-04·17FE+","visc":"0W-20 / 5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL·0W-20 C5 (320i/520i/530i)","classicType":"dsl","aliases":"비엠 BMW 3시리즈 5시리즈 320i 520i 530i X3 X4 G20 G30 G60 G01 B48 C5","tireType":"sedan","tires":[{"inch":18,"size":"245/45R18","trim":"520i·530i 18인치"},{"inch":19,"size":"245/40R19","trim":"5시리즈 M스포츠"},{"inch":18,"size":"225/45R18","trim":"320i 18인치"},{"inch":19,"size":"245/50R19","trim":"X3·X4 19인치"}],"rearNote":"M스포츠 후륜 275/35R19·255/40R18 확인"},{"id":"v19","isImport":true,"m":"BMW","n":"330e / 530e PHEV (G20/G30/G60) · 2.0 가솔린 PHEV (B48)","dn":"330e / 530e PHEV (G20/G30/G60)","eng":"2.0 가솔린 PHEV (B48)","yr":"2019~2026","fu":"h","fuelLabel":"PHEV","l":5.25,"t":"수입차","spec":"BMW LL-17FE+·04","visc":"0W-20 / 5W-30","recOilId":"imp-edge","recNote":"EDGE 0W-20 C5·5W-30 LL (플러그인 하이브리드)","classicType":"gas","aliases":"비엠 BMW 330e 530e PHEV 플러그인 G20 G30 G60 C5","tireType":"sedan","tires":[{"inch":18,"size":"245/45R18","trim":"530e 18인치"},{"inch":19,"size":"245/40R19","trim":"530e M스포츠"},{"inch":18,"size":"225/45R18","trim":"330e 18인치"}],"rearNote":"M스포츠 후륜 275/35R19 확인"},{"id":"v20","isImport":true,"m":"BMW","n":"3 / 5시리즈 / X3 (F30/F10/F25) · 2.0 디젤 (N47)","dn":"3 / 5시리즈 / X3 (F30/F10/F25)","eng":"2.0 디젤 (N47)","yr":"2011~2015","fu":"d","fuelLabel":"디젤","l":5.2,"t":"수입차","spec":"BMW LL-04","visc":"5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL (320d/520d 구형)","classicType":"dsl","aliases":"비엠 BMW 320d 520d X3 F30 F10 F25 N47","tireType":"sedan","tires":[{"inch":17,"size":"225/50R17","trim":"320d"},{"inch":17,"size":"225/55R17","trim":"520d 기본"},{"inch":18,"size":"245/45R18","trim":"520d 18인치"}],"rearNote":"X3 F25는 225/60R17·245/50R18"},{"id":"v21","isImport":true,"m":"BMW","n":"3 / 5시리즈 / X3 (F30/G20/G30/G60) · 2.0 디젤 (B47)","dn":"3 / 5시리즈 / X3 (F30/G20/G30/G60)","eng":"2.0 디젤 (B47)","yr":"2015~2026","fu":"d","fuelLabel":"디젤","l":5.0,"t":"수입차","spec":"BMW LL-04","visc":"5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL (320d/520d/523d)","classicType":"dsl","aliases":"비엠 BMW 320d 520d 523d X3 F30 G20 G30 G60 B47","tireType":"sedan","tires":[{"inch":18,"size":"245/45R18","trim":"520d·523d 18인치"},{"inch":19,"size":"245/40R19","trim":"520d M스포츠"},{"inch":18,"size":"225/45R18","trim":"320d 18인치"},{"inch":19,"size":"245/50R19","trim":"X3 20d"}],"rearNote":"M스포츠 후륜 275/35R19 확인"},{"id":"v22","isImport":true,"m":"BMW","n":"540i / 640i / 740i / X5·X6·X7 40i · 3.0 직렬6기통 가솔린 (B58)","dn":"540i / 640i / 740i / X5·X6·X7 40i","eng":"3.0 직렬6기통 가솔린 (B58)","yr":"2016~2026","fu":"g","fuelLabel":"가솔린","l":6.5,"t":"수입차","spec":"BMW LL-04·17FE+","visc":"0W-20 / 5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL·0W-20 C5","classicType":"dsl","aliases":"비엠 BMW 540i 640i 740i X5 X6 X7 40i B58 C5","tireType":"suv","tires":[{"inch":19,"size":"245/40R19","trim":"540i·640i 전륜"},{"inch":19,"size":"245/45R19","trim":"740i 전륜"},{"inch":20,"size":"275/45R20","trim":"X5·X6 40i"},{"inch":21,"size":"285/45R22","trim":"X7 22인치 참고"}],"rearNote":"X5·X6 21인치는 전 275/40R21·후 315/35R21"},{"id":"v23","isImport":true,"m":"BMW","n":"530d / 730d / X5·X6 30d (F/G바디) · 3.0 직렬6기통 디젤 (N57/B57)","dn":"530d / 730d / X5·X6 30d (F/G바디)","eng":"3.0 직렬6기통 디젤 (N57/B57)","yr":"2011~2026","fu":"d","fuelLabel":"디젤","l":6.5,"t":"수입차","spec":"BMW LL-04","visc":"5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL (6기통 디젤 주력)","classicType":"dsl","aliases":"비엠 BMW 530d 730d X5 X6 30d N57 B57","tireType":"suv","tires":[{"inch":19,"size":"245/40R19","trim":"530d"},{"inch":19,"size":"245/45R19","trim":"730d"},{"inch":20,"size":"275/45R20","trim":"X5·X6 30d"}],"rearNote":"X5·X6 M스포츠 후륜 305/40R20 확인"},{"id":"v24","isImport":true,"m":"BMW","n":"750i / M550i / X5·X7 M50i · 4.4 V8 가솔린 (N63/S68)","dn":"750i / M550i / X5·X7 M50i","eng":"4.4 V8 가솔린 (N63/S68)","yr":"2012~2026","fu":"g","fuelLabel":"가솔린","l":9.5,"t":"수입차","spec":"BMW LL-01·04","visc":"5W-30","recOilId":"imp-edge","recNote":"a/O P1 5W-30 / 대안: EDGE 5W-30 LL (대용량 V8)","classicType":"gas","aliases":"비엠 BMW 750i M550i X5 X7 M50i N63 S68","tireType":"suv","tires":[{"inch":20,"size":"245/40R20","trim":"750i·M550i 전륜"},{"inch":21,"size":"275/45R21","trim":"X5·X7 전륜"}],"rearNote":"후륜 이종(275/35R20·315/40R21) 확인"},{"id":"v25","isImport":true,"m":"MINI","n":"미니 쿠퍼 3·5도어 / 클럽맨 / 컨트리맨 · 1.5 가솔린 (B38)","dn":"미니 쿠퍼 3·5도어 / 클럽맨 / 컨트리맨","eng":"1.5 가솔린 (B38)","yr":"2014~2026","fu":"g","fuelLabel":"가솔린","l":4.25,"t":"수입차","spec":"BMW LL-04·17FE+","visc":"0W-20 / 5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL·0W-20 C5 (3기통)","classicType":"dsl","aliases":"미니 쿠퍼 클럽맨 컨트리맨 MINI F55 F56 F54 F60 B38","tireType":"sedan","tires":[{"inch":16,"size":"195/55R16","trim":"쿠퍼 기본"},{"inch":17,"size":"205/45R17","trim":"쿠퍼 17인치"},{"inch":18,"size":"225/50R18","trim":"컨트리맨 18인치"}],"rearNote":"클럽맨 17인치 225/45R17"},{"id":"v26","isImport":true,"m":"MINI","n":"미니 쿠퍼 S / JCW (F55/F56/F60) · 2.0 가솔린 (B48)","dn":"미니 쿠퍼 S / JCW (F55/F56/F60)","eng":"2.0 가솔린 (B48)","yr":"2014~2026","fu":"g","fuelLabel":"가솔린","l":5.25,"t":"수입차","spec":"BMW LL-04·17FE+","visc":"0W-20 / 5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL·0W-20 C5 (4기통 터보)","classicType":"dsl","aliases":"미니 쿠퍼S JCW MINI F55 F56 F60 B48","tireType":"sedan","tires":[{"inch":17,"size":"205/45R17","trim":"쿠퍼 S 17인치"},{"inch":18,"size":"225/40R18","trim":"JCW·클럽맨 18인치"},{"inch":18,"size":"225/50R18","trim":"컨트리맨 S"}],"rearNote":""},{"id":"v27","isImport":true,"m":"아우디","n":"A4 / A5 / A6 / Q5 (B8/C7) · 2.0 가솔린 TFSI (EA888 2세대)","dn":"A4 / A5 / A6 / Q5 (B8/C7)","eng":"2.0 가솔린 TFSI (EA888 2세대)","yr":"2011~2016","fu":"g","fuelLabel":"가솔린","l":4.6,"t":"수입차","spec":"VW 504.00","visc":"5W-30","recOilId":"imp-aop1","recNote":"a/O P1 C2/C3 5W-30 / 프리미엄: EDGE 5W-30 LL","classicType":"dsl","aliases":"아우디 A4 A5 A6 Q5 B8 C7 TFSI","tireType":"sedan","tires":[{"inch":17,"size":"225/50R17","trim":"A4·A5"},{"inch":18,"size":"245/45R18","trim":"A6 C7"},{"inch":18,"size":"235/60R18","trim":"Q5"}],"rearNote":""},{"id":"v28","isImport":true,"m":"아우디","n":"A4 / A5 / A6 / Q5 (B9/C8/FY) · 2.0 가솔린 40·45 TFSI (EA888 3·4세대)","dn":"A4 / A5 / A6 / Q5 (B9/C8/FY)","eng":"2.0 가솔린 40·45 TFSI (EA888 3·4세대)","yr":"2016~2026","fu":"g","fuelLabel":"가솔린","l":5.2,"t":"수입차","spec":"VW 504.00·508.00","visc":"0W-20 / 5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL·0W-20 C5","classicType":"dsl","aliases":"아우디 A4 A5 A6 Q5 40TFSI 45TFSI B9 C8 FY C5","tireType":"sedan","tires":[{"inch":18,"size":"245/40R18","trim":"A4·A5 B9"},{"inch":18,"size":"225/55R18","trim":"A6 C8 18인치"},{"inch":19,"size":"245/45R19","trim":"A6 C8 19인치"},{"inch":19,"size":"235/55R19","trim":"Q5 FY"}],"rearNote":""},{"id":"v29","isImport":true,"m":"아우디","n":"A4 / A6 / Q5 (B8/B9/C7/C8) · 2.0 디젤 35·40 TDI (EA189/EA288)","dn":"A4 / A6 / Q5 (B8/B9/C7/C8)","eng":"2.0 디젤 35·40 TDI (EA189/EA288)","yr":"2011~2026","fu":"d","fuelLabel":"디젤","l":4.7,"t":"수입차","spec":"VW 507.00","visc":"5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL (VW 507 승인)","classicType":"dsl","aliases":"아우디 A4 A6 Q5 35TDI 40TDI B8 B9 C7 C8","tireType":"sedan","tires":[{"inch":17,"size":"225/50R17","trim":"A4 TDI"},{"inch":18,"size":"245/45R18","trim":"A6 C7 TDI"},{"inch":19,"size":"245/45R19","trim":"A6 C8 TDI"},{"inch":19,"size":"235/55R19","trim":"Q5 TDI"}],"rearNote":""},{"id":"v30","isImport":true,"m":"아우디","n":"A6 / A7 / A8 / Q7 (C7/4G) · 3.0 가솔린 TFSI 슈퍼차저 (EA837)","dn":"A6 / A7 / A8 / Q7 (C7/4G)","eng":"3.0 가솔린 TFSI 슈퍼차저 (EA837)","yr":"2011~2018","fu":"g","fuelLabel":"가솔린","l":6.8,"t":"수입차","spec":"VW 504.00","visc":"5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL (구형 3.0 V6)","classicType":"dsl","aliases":"아우디 A6 A7 A8 Q7 C7 4G 3.0 TFSI","tireType":"sedan","tires":[{"inch":19,"size":"255/40R19","trim":"A6·A7 3.0"},{"inch":19,"size":"255/45R19","trim":"A8"},{"inch":20,"size":"285/45R22","trim":"Q7 참고(285/45R20)"}],"rearNote":"Q7 기본 255/55R19·285/45R20"},{"id":"v31","isImport":true,"m":"아우디","n":"A6 / A7 / A8 / Q7 / Q8 (C8/4M) · 3.0 가솔린 55 TFSI (EA839)","dn":"A6 / A7 / A8 / Q7 / Q8 (C8/4M)","eng":"3.0 가솔린 55 TFSI (EA839)","yr":"2019~2026","fu":"g","fuelLabel":"가솔린","l":7.6,"t":"수입차","spec":"VW 508.00","visc":"0W-20","recOilId":"imp-edge","recNote":"EDGE 0W-20 C5 권장 (VW 508.00 전용 저점도 주의)","classicType":"gas","aliases":"아우디 A6 A7 A8 Q7 Q8 55TFSI C8 4M C5","tireType":"sedan","tires":[{"inch":20,"size":"255/40R20","trim":"A6·A7 55 TFSI"},{"inch":20,"size":"265/40R20","trim":"A8 20인치"},{"inch":21,"size":"285/45R22","trim":"Q7·Q8 대형휠"}],"rearNote":"A6·A7 19인치 245/45R19 / Q7·Q8 285/45R21·285/40R22"},{"id":"v32","isImport":true,"m":"아우디","n":"A6 / A7 / A8 / Q7 / Q8 · 3.0 디젤 45·50 TDI (EA897)","dn":"A6 / A7 / A8 / Q7 / Q8","eng":"3.0 디젤 45·50 TDI (EA897)","yr":"2012~2026","fu":"d","fuelLabel":"디젤","l":6.1,"t":"수입차","spec":"VW 507.00","visc":"5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL (VW 507 승인)","classicType":"dsl","aliases":"아우디 A6 A7 A8 Q7 Q8 45TDI 50TDI","tireType":"suv","tires":[{"inch":19,"size":"245/45R19","trim":"A6 45·50 TDI"},{"inch":20,"size":"255/40R20","trim":"A7 50 TDI"},{"inch":20,"size":"255/55R19","trim":"Q7 19인치"},{"inch":21,"size":"275/45R21","trim":"Q7·Q8 21인치"}],"rearNote":""},{"id":"v33","isImport":true,"m":"폭스바겐","n":"골프 / 티구안 / 파사트 / 아테온 · 2.0 디젤 TDI (EA189/EA288)","dn":"골프 / 티구안 / 파사트 / 아테온","eng":"2.0 디젤 TDI (EA189/EA288)","yr":"2011~2020","fu":"d","fuelLabel":"디젤","l":4.7,"t":"수입차","spec":"VW 507.00","visc":"5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL (구형 2.0 TDI)","classicType":"dsl","aliases":"폭스바겐 VW 골프 티구안 파사트 아테온 TDI","tireType":"sedan","tires":[{"inch":17,"size":"225/45R17","trim":"골프 7세대"},{"inch":18,"size":"235/55R18","trim":"티구안"},{"inch":18,"size":"235/45R18","trim":"파사트"},{"inch":19,"size":"245/40R19","trim":"아테온"}],"rearNote":""},{"id":"v34","isImport":true,"m":"폭스바겐","n":"골프 8세대 / 티구안 / 파사트 / 아테온 · 2.0 디젤 TDI Evo (EA288 Evo)","dn":"골프 8세대 / 티구안 / 파사트 / 아테온","eng":"2.0 디젤 TDI Evo (EA288 Evo)","yr":"2021~2026","fu":"d","fuelLabel":"디젤","l":5.5,"t":"수입차","spec":"VW 507.00","visc":"0W-30 / 5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 0W-30 C2/C3·5W-30 LL (신형 2.0 TDI Evo)","classicType":"dsl","aliases":"폭스바겐 VW 골프8 티구안 파사트 아테온 TDI Evo","tireType":"sedan","tires":[{"inch":17,"size":"225/45R17","trim":"골프 8세대"},{"inch":18,"size":"235/55R18","trim":"티구안 18인치"},{"inch":19,"size":"255/45R19","trim":"티구안 19인치"},{"inch":19,"size":"245/40R19","trim":"아테온"}],"rearNote":""},{"id":"v35","isImport":true,"m":"폭스바겐","n":"골프 GTI / 티구안 올스페이스 / 파사트 · 2.0 가솔린 TSI (EA888)","dn":"골프 GTI / 티구안 올스페이스 / 파사트","eng":"2.0 가솔린 TSI (EA888)","yr":"2013~2026","fu":"g","fuelLabel":"가솔린","l":5.7,"t":"수입차","spec":"VW 504.00·508.00","visc":"0W-20 / 5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL·0W-20 C5","classicType":"dsl","aliases":"폭스바겐 VW 골프 GTI 티구안 올스페이스 파사트 TSI C5","tireType":"sedan","tires":[{"inch":18,"size":"225/40R18","trim":"골프 GTI 18인치"},{"inch":19,"size":"235/35R19","trim":"골프 GTI 19인치"},{"inch":18,"size":"235/55R18","trim":"티구안 올스페이스"}],"rearNote":""},{"id":"v36","isImport":true,"m":"폭스바겐","n":"제타 (7세대) · 1.4·1.5 가솔린 TSI (EA211)","dn":"제타 (7세대)","eng":"1.4·1.5 가솔린 TSI (EA211)","yr":"2020~2026","fu":"g","fuelLabel":"가솔린","l":4.3,"t":"수입차","spec":"VW 508.00","visc":"0W-20","recOilId":"imp-edge","recNote":"EDGE 0W-20 C5 권장 (1.4T 4.0L / 1.5T 4.3L)","classicType":"gas","aliases":"폭스바겐 VW 제타 7세대 TSI C5","tireType":"sedan","tires":[{"inch":16,"size":"205/60R16","trim":"제타 기본"},{"inch":17,"size":"205/55R17","trim":"제타 프레스티지"}],"rearNote":""},{"id":"v37","isImport":true,"m":"폭스바겐","n":"투아렉 (3세대) · 3.0 디젤 TDI (EA897)","dn":"투아렉 (3세대)","eng":"3.0 디젤 TDI (EA897)","yr":"2019~2026","fu":"d","fuelLabel":"디젤","l":6.1,"t":"수입차","spec":"VW 507.00","visc":"5W-30","recOilId":"imp-edge","recNote":"a/O P1 C2/C3 5W-30 / 대안: EDGE 5W-30 LL (2세대는 7.7L→8L)","classicType":"dsl","aliases":"폭스바겐 VW 투아렉 3세대 TDI","tireType":"suv","tires":[{"inch":19,"size":"255/55R19","trim":"투아렉 19인치"},{"inch":20,"size":"275/45R20","trim":"투아렉 20인치"},{"inch":22,"size":"285/40R22","trim":"투아렉 22인치"}],"rearNote":"3세대 20·21인치 285/45R20·285/40R21 트림 있음"},{"id":"v38","isImport":true,"m":"볼보","n":"XC40 / XC60 / S60 / S90 / V60CC · 2.0 가솔린 T4·T5·T6 (Drive-E)","dn":"XC40 / XC60 / S60 / S90 / V60CC","eng":"2.0 가솔린 T4·T5·T6 (Drive-E)","yr":"2016~2020","fu":"g","fuelLabel":"가솔린","l":5.6,"t":"수입차","spec":"VCC RBS0-2AE","visc":"0W-20","recOilId":"imp-edge","recNote":"EDGE 0W-20 C5 권장 (볼보 0W-20 전용, T5/T6 5.6~5.9L)","classicType":"gas","aliases":"볼보 XC40 XC60 S60 S90 V60CC T4 T5 T6 C5","tireType":"suv","tires":[{"inch":18,"size":"235/55R18","trim":"XC40"},{"inch":19,"size":"235/55R19","trim":"XC60"},{"inch":18,"size":"245/45R18","trim":"S90"},{"inch":18,"size":"235/45R18","trim":"S60"}],"rearNote":""},{"id":"v39","isImport":true,"m":"볼보","n":"XC40 / XC60 / XC90 / S90 / V60CC · 2.0 가솔린 MHEV B4·B5·B6","dn":"XC40 / XC60 / XC90 / S90 / V60CC","eng":"2.0 가솔린 MHEV B4·B5·B6","yr":"2021~2026","fu":"g","fuelLabel":"MHEV","l":6.1,"t":"수입차","spec":"VCC RBS0-2AE","visc":"0W-20","recOilId":"imp-edge","recNote":"EDGE 0W-20 C5 권장 (2025년식·B4는 5.6L→6L)","classicType":"gas","aliases":"볼보 XC40 XC60 XC90 S90 V60CC B4 B5 B6 C5","tireType":"suv","tires":[{"inch":19,"size":"235/50R19","trim":"XC40 B4"},{"inch":19,"size":"235/55R19","trim":"XC60 B5·B6"},{"inch":20,"size":"275/45R20","trim":"XC90 20인치"},{"inch":19,"size":"255/40R19","trim":"S90 B5"}],"rearNote":"XC60 20인치 255/45R20 / XC90 21인치 275/40R21"},{"id":"v40","isImport":true,"m":"볼보","n":"XC60 / XC90 / S90 T8 PHEV · 2.0 가솔린 PHEV (B420T)","dn":"XC60 / XC90 / S90 T8 PHEV","eng":"2.0 가솔린 PHEV (B420T)","yr":"2018~2026","fu":"h","fuelLabel":"PHEV","l":5.6,"t":"수입차","spec":"VCC RBS0-2AE","visc":"0W-20","recOilId":"imp-edge","recNote":"EDGE 0W-20 C5 권장 (볼보 플러그인 하이브리드)","classicType":"gas","aliases":"볼보 XC60 XC90 S90 T8 PHEV C5","tireType":"suv","tires":[{"inch":20,"size":"255/45R20","trim":"XC60 T8"},{"inch":21,"size":"275/40R21","trim":"XC90 T8"},{"inch":19,"size":"255/40R19","trim":"S90 T8"}],"rearNote":""},{"id":"v41","isImport":true,"m":"볼보","n":"XC60 / XC90 / S90 / V60CC · 2.0 디젤 D4·D5 (Drive-E)","dn":"XC60 / XC90 / S90 / V60CC","eng":"2.0 디젤 D4·D5 (Drive-E)","yr":"2015~2020","fu":"d","fuelLabel":"디젤","l":5.2,"t":"수입차","spec":"VCC RBS0-2AE","visc":"0W-20","recOilId":"imp-edge","recNote":"EDGE 0W-20 C5 권장 (Drive-E 4기통 디젤)","classicType":"dsl","aliases":"볼보 XC60 XC90 S90 V60CC D4 D5 디젤 C5","tireType":"suv","tires":[{"inch":19,"size":"235/55R19","trim":"XC60 D4·D5"},{"inch":20,"size":"275/45R20","trim":"XC90 D5"},{"inch":18,"size":"245/45R18","trim":"S90 D4·D5"}],"rearNote":""},{"id":"v42","isImport":true,"m":"렉서스","n":"ES300h (6·7세대) · 2.5 하이브리드 (2AR-FXE/A25A)","dn":"ES300h (6·7세대)","eng":"2.5 하이브리드 (2AR-FXE/A25A)","yr":"2012~2026","fu":"h","fuelLabel":"하이브리드","l":4.5,"t":"수입차","spec":"API SP·ILSAC GF-6A","visc":"0W-16 / 0W-20","recOilId":"imp-kixx-hyb","recNote":"Kixx Hybrid 0W-20 최우선 추천 (6세대 4.4L / 7세대 4.5L)","classicType":"gas","aliases":"렉서스 ES ES300h 300h 하이브리드","tireType":"sedan","tires":[{"inch":17,"size":"215/55R17","trim":"ES300h 기본"},{"inch":18,"size":"235/45R18","trim":"ES300h 럭셔리+"}],"rearNote":""},{"id":"v43","isImport":true,"m":"렉서스","n":"NX300h / NX350h / UX250h · 2.0·2.5 하이브리드","dn":"NX300h / NX350h / UX250h","eng":"2.0·2.5 하이브리드","yr":"2015~2026","fu":"h","fuelLabel":"하이브리드","l":4.5,"t":"수입차","spec":"API SP·ILSAC GF-6A","visc":"0W-16 / 0W-20","recOilId":"imp-kixx-hyb","recNote":"Kixx Hybrid 0W-20 최우선 추천 (UX250h 4.3L)","classicType":"gas","aliases":"렉서스 NX300h NX350h UX250h 하이브리드","tireType":"suv","tires":[{"inch":18,"size":"225/60R18","trim":"NX300h"},{"inch":18,"size":"235/60R18","trim":"NX350h 18인치"},{"inch":20,"size":"235/50R20","trim":"NX350h 20인치"},{"inch":18,"size":"225/50R18","trim":"UX250h"}],"rearNote":""},{"id":"v44","isImport":true,"m":"렉서스","n":"RX350h (5세대) · 2.5 하이브리드 (A25A-FXS)","dn":"RX350h (5세대)","eng":"2.5 하이브리드 (A25A-FXS)","yr":"2023~2026","fu":"h","fuelLabel":"하이브리드","l":4.5,"t":"수입차","spec":"API SP·ILSAC GF-6A","visc":"0W-16 / 0W-20","recOilId":"imp-kixx-hyb","recNote":"Kixx Hybrid 0W-20 최우선 추천 (신형 2.5 HEV)","classicType":"gas","aliases":"렉서스 RX350h 5세대 하이브리드","tireType":"suv","tires":[{"inch":21,"size":"235/50R21","trim":"RX350h 21인치"},{"inch":19,"size":"235/60R19","trim":"RX350h 19인치"}],"rearNote":""},{"id":"v45","isImport":true,"m":"렉서스","n":"RX450h (4세대) · 3.5 V6 하이브리드 (2GR-FXS)","dn":"RX450h (4세대)","eng":"3.5 V6 하이브리드 (2GR-FXS)","yr":"2016~2022","fu":"h","fuelLabel":"하이브리드","l":6.1,"t":"수입차","spec":"API SP·ILSAC GF-6A","visc":"0W-20","recOilId":"imp-kixx-hyb","recNote":"Kixx Hybrid 0W-20 최우선 추천 (V6 하이브리드)","classicType":"gas","aliases":"렉서스 RX450h 4세대 하이브리드","tireType":"suv","tires":[{"inch":20,"size":"235/55R20","trim":"RX450h 20인치"},{"inch":18,"size":"235/65R18","trim":"RX450h 18인치"}],"rearNote":""},{"id":"v46","isImport":true,"m":"토요타","n":"캠리 / 라브4 / 시에나 하이브리드 · 2.5 하이브리드 (A25A-FXS)","dn":"캠리 / 라브4 / 시에나 하이브리드","eng":"2.5 하이브리드 (A25A-FXS)","yr":"2012~2026","fu":"h","fuelLabel":"하이브리드","l":4.5,"t":"수입차","spec":"API SP·ILSAC GF-6A","visc":"0W-16 / 0W-20","recOilId":"imp-kixx-hyb","recNote":"Kixx Hybrid 0W-20 최우선 추천 (구형 시에나 3.5는 6.1L)","classicType":"gas","aliases":"토요타 도요타 캠리 라브4 RAV4 시에나 하이브리드","tireType":"sedan","tires":[{"inch":18,"size":"235/45R18","trim":"캠리 하이브리드"},{"inch":18,"size":"225/60R18","trim":"라브4 하이브리드"},{"inch":18,"size":"235/60R18","trim":"시에나 하이브리드"}],"rearNote":"구형 캠리 215/55R17"},{"id":"v47","isImport":true,"m":"토요타","n":"프리우스 (3·4·5세대) · 1.8·2.0 하이브리드","dn":"프리우스 (3·4·5세대)","eng":"1.8·2.0 하이브리드","yr":"2011~2026","fu":"h","fuelLabel":"하이브리드","l":4.2,"t":"수입차","spec":"API SP·ILSAC GF-6A","visc":"0W-16 / 0W-20","recOilId":"imp-kixx-hyb","recNote":"Kixx Hybrid 0W-20 최우선 추천 (소형 하이브리드)","classicType":"gas","aliases":"토요타 도요타 프리우스 하이브리드","tireType":"sedan","tires":[{"inch":15,"size":"195/65R15","trim":"3·4세대 기본"},{"inch":17,"size":"215/45R17","trim":"4세대 17인치"},{"inch":19,"size":"195/50R19","trim":"5세대 19인치"}],"rearNote":"5세대 195/50R19는 전용 규격 확인"},{"id":"v48","isImport":true,"m":"혼다","n":"어코드 하이브리드 (10·11세대) · 2.0 하이브리드 (LFA/LFC)","dn":"어코드 하이브리드 (10·11세대)","eng":"2.0 하이브리드 (LFA/LFC)","yr":"2018~2026","fu":"h","fuelLabel":"하이브리드","l":4.0,"t":"수입차","spec":"API SP·ILSAC GF-6A","visc":"0W-20","recOilId":"imp-kixx-hyb","recNote":"Kixx Hybrid 0W-20 최우선 추천 (실용량 4.0L)","classicType":"gas","aliases":"혼다 어코드 하이브리드","tireType":"sedan","tires":[{"inch":17,"size":"225/50R17","trim":"10세대 기본"},{"inch":18,"size":"235/45R18","trim":"10·11세대 투어링"}],"rearNote":""},{"id":"v49","isImport":true,"m":"혼다","n":"CR-V 하이브리드 (5·6세대) · 2.0 하이브리드 (LFA/LFC)","dn":"CR-V 하이브리드 (5·6세대)","eng":"2.0 하이브리드 (LFA/LFC)","yr":"2021~2026","fu":"h","fuelLabel":"하이브리드","l":4.0,"t":"수입차","spec":"API SP·ILSAC GF-6A","visc":"0W-20","recOilId":"imp-kixx-hyb","recNote":"Kixx Hybrid 0W-20 최우선 추천 (실용량 4.0L)","classicType":"gas","aliases":"혼다 CR-V CRV 씨알브이 하이브리드","tireType":"suv","tires":[{"inch":18,"size":"235/60R18","trim":"5·6세대 18인치"},{"inch":19,"size":"235/55R19","trim":"6세대 투어링 19인치"}],"rearNote":""},{"id":"v50","isImport":true,"m":"포르쉐","n":"마칸 (2.0 터보, 95B) · 2.0 가솔린 터보 (EA888)","dn":"마칸 (2.0 터보, 95B)","eng":"2.0 가솔린 터보 (EA888)","yr":"2015~2026","fu":"g","fuelLabel":"가솔린","l":5.2,"t":"수입차","spec":"Porsche C30·C20","visc":"5W-30 / 0W-20","recOilId":"imp-edge","recNote":"EDGE 5W-30 LL (Porsche C30 정식승인, 19년~ C20 0W-20)","classicType":"dsl","aliases":"포르쉐 마칸 95B 2.0","tireType":"suv","tires":[{"inch":19,"size":"235/55R19","trim":"마칸 19인치 전륜"},{"inch":20,"size":"265/45R20","trim":"마칸 20인치 전륜"}],"rearNote":"후륜 이종(255/50R19·295/40R20) 필수 확인"},{"id":"v51","isImport":true,"m":"포르쉐","n":"마칸 S·GTS / 카이엔 / 파나메라 (V6) · 2.9·3.0 V6 가솔린","dn":"마칸 S·GTS / 카이엔 / 파나메라 (V6)","eng":"2.9·3.0 V6 가솔린","yr":"2015~2026","fu":"g","fuelLabel":"가솔린","l":7.6,"t":"수입차","spec":"Porsche C30·C20","visc":"0W-20 / 5W-30","recOilId":"imp-edge","recNote":"EDGE 5W-30 LL·0W-20 C5 (차종별 7.2~8.0L)","classicType":"dsl","aliases":"포르쉐 마칸S GTS 카이엔 파나메라 V6","tireType":"suv","tires":[{"inch":20,"size":"265/45R20","trim":"마칸 S·GTS 전륜"},{"inch":20,"size":"275/45R20","trim":"카이엔 20인치 전륜"},{"inch":21,"size":"285/40R21","trim":"카이엔 21인치"},{"inch":20,"size":"275/40R20","trim":"파나메라 전륜"}],"rearNote":"전후 이종 규격(후륜 295~315폭) 확인"},{"id":"v52","isImport":true,"m":"포르쉐","n":"카이엔 S / GTS / 터보 (V8) · 4.0 V8 가솔린 터보","dn":"카이엔 S / GTS / 터보 (V8)","eng":"4.0 V8 가솔린 터보","yr":"2018~2026","fu":"g","fuelLabel":"가솔린","l":9.5,"t":"수입차","spec":"Porsche C40","visc":"0W-40","recOilId":"imp-edge","recNote":"고성능 V8 (Porsche C40 0W-40 별도 발주 권장, 엣지 기준 참고가)","classicType":"gas","aliases":"포르쉐 카이엔 S GTS 터보 V8 C40 0W-40","tireType":"suv","tires":[{"inch":20,"size":"275/45R20","trim":"카이엔 20인치 전륜"},{"inch":22,"size":"285/40R22","trim":"카이엔 22인치 전륜"},{"inch":21,"size":"285/40R21","trim":"카이엔 21인치 전륜"}],"rearNote":"후륜 305/40R20·315/35R21·315/35R22 확인"},{"id":"v53","isImport":true,"m":"포드","n":"익스플로러 (5·6세대) · 2.3 에코부스트 가솔린","dn":"익스플로러 (5·6세대)","eng":"2.3 에코부스트 가솔린","yr":"2015~2026","fu":"g","fuelLabel":"가솔린","l":5.7,"t":"수입차","spec":"API SP·GF-6","visc":"5W-30","recOilId":"imp-aop1","recNote":"a/O P1 C2/C3 5W-30 / 가성비: GTX·클래식 (5세대 5.4L)","classicType":"gas","aliases":"포드 익스플로러 2.3 에코부스트","tireType":"suv","tires":[{"inch":20,"size":"255/55R20","trim":"익스플로러 20인치"},{"inch":18,"size":"245/60R18","trim":"익스플로러 18인치"}],"rearNote":""},{"id":"v54","isImport":true,"m":"포드","n":"익스플로러 (5세대) / 링컨 노틸러스 · 3.5 V6 가솔린","dn":"익스플로러 (5세대) / 링컨 노틸러스","eng":"3.5 V6 가솔린","yr":"2011~2019","fu":"g","fuelLabel":"가솔린","l":5.7,"t":"수입차","spec":"API SP·GF-6","visc":"5W-20 / 5W-30","recOilId":"imp-gtx","recNote":"a/O P1 C2/C3 5W-30 / 대안: GTX 5W-30·클래식 가솔린 SP","classicType":"gas","aliases":"포드 익스플로러 3.5 링컨 노틸러스 MKX","tireType":"suv","tires":[{"inch":20,"size":"255/50R20","trim":"익스플로러 5세대"},{"inch":20,"size":"245/50R20","trim":"링컨 노틸러스"}],"rearNote":""},{"id":"v55","isImport":true,"m":"지프","n":"랭글러 / 체로키 / 컴패스 · 2.0 가솔린 터보","dn":"랭글러 / 체로키 / 컴패스","eng":"2.0 가솔린 터보","yr":"2018~2026","fu":"g","fuelLabel":"가솔린","l":4.7,"t":"수입차","spec":"API SP·GF-6","visc":"5W-30","recOilId":"imp-aop1","recNote":"a/O P1 C2/C3 5W-30 / 가성비: GTX 5W-30 (4기통 터보)","classicType":"gas","aliases":"지프 랭글러 체로키 컴패스 2.0","tireType":"suv","tires":[{"inch":17,"size":"225/60R17","trim":"체로키·컴패스 17인치"},{"inch":18,"size":"225/55R18","trim":"체로키 리미티드 18인치"},{"inch":18,"size":"255/70R18","trim":"랭글러 사하라 18인치"}],"rearNote":"랭글러 사하라 255/70R18 · 루비콘 255/75R17 AT/MT 확인"},{"id":"v56","isImport":true,"m":"지프","n":"그랜드체로키 / 랭글러 (3.6) · 3.6 V6 펜타스타 가솔린","dn":"그랜드체로키 / 랭글러 (3.6)","eng":"3.6 V6 펜타스타 가솔린","yr":"2011~2026","fu":"g","fuelLabel":"가솔린","l":5.7,"t":"수입차","spec":"API SP·GF-6","visc":"0W-20 / 5W-20","recOilId":"imp-edge","recNote":"EDGE 0W-20 C5 / 대안: 킥스 하이브리드 0W-20 (V6 주력)","classicType":"gas","aliases":"지프 그랜드체로키 랭글러 3.6 펜타스타","tireType":"suv","tires":[{"inch":20,"size":"265/50R20","trim":"그랜드체로키 20인치"},{"inch":18,"size":"265/60R18","trim":"그랜드체로키 18인치"}],"rearNote":""},{"id":"v57","isImport":true,"m":"랜드로버","n":"이보크 / 디스커버리 스포츠 / 벨라 · 2.0 인제니움 디젤·가솔린","dn":"이보크 / 디스커버리 스포츠 / 벨라","eng":"2.0 인제니움 디젤·가솔린","yr":"2016~2026","fu":"d","fuelLabel":"디젤","l":6.5,"t":"수입차","spec":"STJLR.03.5007","visc":"0W-30 / 5W-30","recOilId":"imp-edge","recNote":"EDGE 0W-30 C2·5W-30 C1 (가솔린 P250은 7.0L)","classicType":"dsl","aliases":"랜드로버 레인지로버 이보크 디스커버리스포츠 벨라 인제니움 C2","tireType":"suv","tires":[{"inch":19,"size":"235/55R19","trim":"디스커버리 스포츠"},{"inch":20,"size":"235/50R20","trim":"이보크 20인치"},{"inch":20,"size":"255/50R20","trim":"벨라 20인치"}],"rearNote":""},{"id":"v58","isImport":true,"m":"랜드로버","n":"디스커버리 / 레인지로버 (3.0) · 3.0 인제니움 직렬6기통 (D300/P400)","dn":"디스커버리 / 레인지로버 (3.0)","eng":"3.0 인제니움 직렬6기통 (D300/P400)","yr":"2019~2026","fu":"d","fuelLabel":"디젤","l":8.8,"t":"수입차","spec":"STJLR.03.5006","visc":"0W-20 / 0W-30","recOilId":"imp-edge","recNote":"EDGE 0W-20 C5 (STJLR.03.5006 승인, 구형 TDV6는 6.0L)","classicType":"dsl","aliases":"랜드로버 디스커버리 레인지로버 D300 P400 C5","tireType":"suv","tires":[{"inch":20,"size":"255/55R20","trim":"디스커버리 20인치"},{"inch":21,"size":"275/45R21","trim":"레인지로버 21인치"},{"inch":22,"size":"275/40R22","trim":"레인지로버 22인치"}],"rearNote":""},{"id":"v59","isImport":true,"m":"푸조","n":"3008 / 5008 / 508 (2세대) · 1.5 디젤 BlueHDi (DV5RC)","dn":"3008 / 5008 / 508 (2세대)","eng":"1.5 디젤 BlueHDi (DV5RC)","yr":"2018~2026","fu":"d","fuelLabel":"디젤","l":4.0,"t":"수입차","spec":"PSA B71 2312","visc":"0W-30 (ACEA C2)","recOilId":"imp-edge","recNote":"EDGE 0W-30 C2 권장 (PSA B71 2312 대응)","classicType":"dsl","aliases":"푸조 3008 5008 508 BlueHDi 디젤 PSA B71 2312 C2","tireType":"suv","tires":[{"inch":18,"size":"225/55R18","trim":"3008·5008 18인치"},{"inch":18,"size":"235/45R18","trim":"508 18인치"},{"inch":19,"size":"205/55R19","trim":"3008 GT 19인치"}],"rearNote":""},{"id":"v60","isImport":true,"m":"푸조","n":"3008 / 2008 / 5008 · 1.2 가솔린 PureTech (EB2ADTS)","dn":"3008 / 2008 / 5008","eng":"1.2 가솔린 PureTech (EB2ADTS)","yr":"2018~2026","fu":"g","fuelLabel":"가솔린","l":4.0,"t":"수입차","spec":"PSA B71 2312","visc":"0W-30 (ACEA C2)","recOilId":"imp-edge","recNote":"EDGE 0W-30 C2 권장 (습식 타이밍벨트 규격 주의)","classicType":"gas","aliases":"푸조 3008 2008 5008 PureTech 가솔린 PSA B71 2312 C2","tireType":"suv","tires":[{"inch":18,"size":"225/55R18","trim":"3008·5008"},{"inch":17,"size":"215/60R17","trim":"2008 17인치"}],"rearNote":""}],"popularImports":["v10","v12","v18","v21","v28","v39","v42","v46","v33","v25","v50","v52","v59"],"tireModels":[{"id":"nx-iq","brand":"넥센","name":"아이큐 (i.Q series1)","code":"i.Q","veh":"both","tier":"economy","role":"primary","desc":"넥센 가성비 실속형 주력 · 13~16인치 경제적 사계절","source":"넥센타이어 2026 공장도 기표가","prices":{"155/70R13":60500,"165/65R13":64900,"175/60R13":68200,"175/70R13":64900,"165/60R14":80300,"185/60R14":91300,"185/65R14":79200,"195/70R14":74800,"175/50R15":95700,"185/65R15":107800,"195/55R15":123200,"195/60R15":116600,"195/65R15":113300,"205/60R15":122100,"205/65R15":119900,"205/70R15":110000,"215/65R15":122100,"215/70R15":112200,"255/70R15":150700,"205/60R16":137500,"205/65R16":128700,"215/60R16":146300,"225/60R16":158400,"225/70R16":117700,"245/70R16":150700,"255/65R16":166100}},{"id":"hk-lf-lh01","brand":"한국","name":"라우펜 S FIT AS","code":"LH01","veh":"both","tier":"economy","role":"primary","desc":"한국타이어 라우펜 가성비 주력 · 16~20인치 사계절","source":"한국타이어(라우펜) 2026 공장도 기표가","prices":{"195/50R16":160600,"205/55R16":118800,"205/55R17":148500,"215/45R17":148500,"215/50R17":145200,"215/55R17":144100,"225/45R17":158400,"225/50R17":151800,"225/55R17":159500,"235/55R17":166100,"245/45R17":182600,"225/40R18":171600,"225/45R18":174900,"225/55R18":173800,"225/60R18":213400,"235/45R18":182600,"235/50R18":177100,"235/55R18":179300,"245/40R18":195800,"245/45R18":190300,"245/50R18":192500,"235/55R19":207900,"245/40R19":244200,"245/45R19":212300,"255/55R19":220000,"275/40R19":287100,"245/45R20":245300,"245/50R20":255200,"255/50R20":249700,"265/50R20":264000}},{"id":"hk-lf-lh41","brand":"한국","name":"라우펜 G FIT AS","code":"LH41","veh":"both","tier":"economy","role":"alt","desc":"한국타이어 라우펜 경·소형 가성비 · 13~17인치 사계절","source":"한국타이어(라우펜) 2026 공장도 기표가","prices":{"155/70R13":70400,"175/60R13":82500,"165/60R14":91300,"185/65R14":91300,"185/60R15":149600,"185/65R15":126500,"195/55R15":130900,"195/65R15":132000,"205/65R15":138600,"215/70R15":140800,"205/60R16":159500,"205/65R16":148500,"215/60R16":165000,"225/60R16":179300,"235/60R16":174900,"225/60R17":198000,"235/60R17":204600}},{"id":"hk-lf-ld01","brand":"한국","name":"라우펜 X FIT HT","code":"LD01","veh":"suv","tier":"economy","role":"primary","desc":"한국타이어 라우펜 SUV 가성비 · 16~18인치 내마모","source":"한국타이어(라우펜) 2026 공장도 기표가","prices":{"235/70R16":147400,"245/70R16":188100,"235/65R17":195800,"235/60R18":218900,"245/60R18":229900,"255/60R18":246400,"265/60R18":259600}},{"id":"hk-h318","brand":"한국","name":"키너지 ST AS","code":"H318","veh":"sedan","tier":"advanced","role":"primary","desc":"사계절 고급형 · 내마모·밸런스 우수 (단종 H308 대체 현행)","source":"한국타이어 2026 공장도 기표가","prices":{"155/70R14":78100,"165/60R14":100100,"165/65R14":86900,"175/60R14":110000,"175/65R14":100100,"185/65R14":96800,"165/60R15":95700,"175/50R15":113300,"185/55R15":135300,"185/65R15":138600,"195/55R15":136400,"195/65R15":139700,"205/65R15":147400,"215/65R15":143000,"195/45R16":143000,"205/50R16":139700,"205/55R16":137500,"205/60R16":180400,"205/65R16":171600,"215/55R16":145200,"215/60R16":182600,"225/55R16":150700,"225/60R16":199100,"205/45R17":157300,"205/50R17":156200,"205/55R17":162800,"215/45R17":166100,"215/50R17":158400,"215/55R17":160600,"215/60R17":192500,"225/45R17":179300,"225/50R17":165000,"225/55R17":177100,"235/55R17":183700,"245/45R17":192500,"225/40R18":183700,"225/45R18":193600,"225/55R18":185900,"235/40R18":190300,"235/45R18":196900,"235/50R18":188100,"245/45R18":205700,"245/50R18":212300,"245/40R19":258500,"245/45R19":255200,"275/35R19":323400,"275/40R19":303600}},{"id":"hk-h462","brand":"한국","name":"벤투스 S2 AS","code":"H462","veh":"sedan","tier":"premium","role":"primary","desc":"프리미엄 컴포트 · 오토뷰 2026 제동 1위 (단종 노블2 대체)","source":"한국타이어 2026 공장도 기표가","prices":{"195/55R16":165000,"205/55R16":156200,"205/60R16":198000,"205/65R16":191400,"215/60R16":200200,"225/60R16":216700,"205/50R17":176000,"205/55R17":183700,"215/45R17":187000,"215/50R17":179300,"215/55R17":188100,"225/45R17":200200,"225/50R17":192500,"225/55R17":203500,"235/45R17":231000,"235/55R17":212300,"245/40R17":264000,"225/45R18":232100,"225/55R18":270600,"235/40R18":239800,"235/45R18":232100,"235/50R18":238700,"245/45R18":257400,"245/50R18":266200,"275/40R18":301400,"235/35R19":302500,"235/45R19":305800,"245/40R19":294800,"245/45R19":291500,"275/35R19":366300,"275/40R19":344300,"245/40R20":352000,"275/35R20":410300}},{"id":"hk-h472","brand":"한국","name":"벤투스 에어 S","code":"H472","veh":"sedan","tier":"premium","role":"alt","desc":"최상급 플래그십 승차감 · 정숙성 특화 (대형·수입 세단)","source":"한국타이어 2026 공장도 기표가","prices":{"205/45R17":202400,"215/45R17":221100,"215/50R17":207900,"215/55R17":229900,"225/45R17":224400,"225/50R17":234300,"225/55R17":246400,"245/45R17":261800,"225/40R18":271700,"225/45R18":258500,"225/50R18":248600,"225/55R18":244200,"235/40R18":271700,"235/45R18":260700,"235/50R18":269500,"245/40R18":286000,"245/45R18":292600,"245/50R18":298100,"255/35R18":330000,"255/40R18":320100,"255/45R18":312400,"275/40R18":339900,"225/40R19":291500,"245/40R19":314600,"245/45R19":324500,"245/50R19":346500,"255/35R19":355300,"255/40R19":349800,"255/45R19":330000,"275/35R19":409200,"275/40R19":379500,"245/35R20":407000,"245/40R20":390500,"245/45R20":382800,"255/40R20":418000,"275/35R20":454300,"275/40R20":441100}},{"id":"hk-ra55","brand":"한국","name":"다이나프로 HP3","code":"RA55","veh":"suv","tier":"advanced","role":"primary","desc":"SUV 고급형 신형 · 젖은노면·내마모 개선 (구형 HL3 대체)","source":"한국타이어 2026 공장도 기표가","prices":{"255/70R15":180400,"205/70R16":124300,"215/65R16":145200,"215/70R16":137500,"225/70R16":145200,"235/60R16":201300,"235/70R16":157300,"255/65R16":202400,"205/55R17":151800,"215/65R17":198000,"225/60R17":203500,"225/65R17":201300,"235/60R17":215600,"235/65R17":206800,"245/65R17":214500,"215/45R18":172700,"215/50R18":163900,"215/55R18":167200,"225/55R18":183700,"225/60R18":222200,"235/55R18":185900,"235/60R18":224400,"245/60R18":242000,"255/55R18":206800,"255/60R18":258500,"265/60R18":267300,"225/55R19":196900,"235/50R19":222200,"235/55R19":215600,"245/45R19":223300,"255/50R19":227700,"235/55R20":232100,"245/50R20":266200,"255/45R20":287100,"255/50R20":251900,"265/50R20":268400,"245/45R21":294800}},{"id":"hk-ra43","brand":"한국","name":"다이나프로 HPX","code":"RA43","veh":"suv","tier":"premium","role":"primary","desc":"SUV 프리미엄 컴포트 · 고하중·정숙성·긴 수명 (현행 최주력)","source":"한국타이어 2026 공장도 기표가","prices":{"225/60R17":250800,"235/60R17":266200,"235/65R17":265100,"245/60R17":270600,"215/45R18":210100,"215/55R18":196900,"225/55R18":203500,"225/60R18":258500,"235/55R18":217800,"235/60R18":262900,"235/65R18":288200,"245/60R18":286000,"255/55R18":237600,"255/60R18":301400,"265/60R18":313500,"225/55R19":221100,"235/50R19":258500,"235/55R19":248600,"245/45R19":255200,"245/50R19":270600,"255/50R19":265100,"255/55R19":254100,"265/50R19":265100,"265/55R19":280500,"235/55R20":290400,"245/45R20":331100,"245/50R20":300300,"255/45R20":326700,"255/50R20":287100,"255/55R20":303600,"265/45R20":355300,"265/50R20":294800,"275/40R20":333300,"275/45R20":336600,"275/55R20":367400,"285/40R20":372900,"295/40R20":392700,"305/40R20":412500,"315/35R20":369600,"235/50R21":325600,"245/45R21":345400,"255/40R21":365200,"275/45R21":376200,"315/40R21":431200,"265/40R22":383900,"275/40R22":432300,"275/45R22":413600,"275/50R22":418000,"315/35R22":477400}},{"id":"hk-ion-ih01","brand":"한국","name":"아이온 에보 AS","code":"iON IH01","veh":"sedan","tier":"ev","role":"primary","desc":"EV 특화 저소음·저회전저항 사계절 (내연기관·HEV 공용 장착 가능)","source":"한국타이어 2026 공장도 기표가","prices":{"215/60R17":255200,"225/40R18":320100,"225/55R18":289300,"235/45R18":320100,"215/50R19":259600,"235/40R19":367400,"235/45R19":352000,"245/40R19":386100,"245/45R19":312400,"255/40R19":349800,"275/35R19":424600,"275/40R19":359700,"275/45R19":355300,"285/40R19":394900,"235/35R20":566500,"245/40R20":421300,"245/45R20":454300,"255/40R20":443300,"255/45R20":349800,"275/30R20":572000,"275/35R20":544500,"275/40R20":522500,"285/35R20":572000,"285/40R20":544500,"245/35R21":553300,"255/40R21":364100,"265/35R21":601700,"265/40R21":534600,"285/35R21":548900,"295/30R21":663300,"305/30R21":695200}},{"id":"hk-ion-ih01a","brand":"한국","name":"아이온 에보 AS SUV","code":"iON IH01A","veh":"suv","tier":"ev","role":"primary","desc":"SUV EV 특화 고하중·정숙 사계절 (일반 SUV·하이브리드 공용 가능)","source":"한국타이어 2026 공장도 기표가","prices":{"225/60R18":275000,"235/55R18":303600,"235/60R18":289300,"225/55R19":323400,"235/50R19":288200,"235/55R19":273900,"255/45R19":359700,"255/50R19":311300,"255/60R19":316800,"235/45R20":431200,"235/50R20":431200,"245/45R20":454300,"255/40R20":443300,"255/45R20":349800,"255/50R20":443300,"255/55R20":408100,"265/45R20":402600,"275/40R20":522500,"275/45R20":463100,"275/50R20":454300,"295/45R20":544500,"235/45R21":364100,"255/35R21":548900,"255/40R21":364100,"255/45R21":449900,"265/45R21":474100,"275/35R21":570900,"275/40R21":522500,"275/45R21":497200,"285/40R21":561000,"285/45R21":498300,"315/35R21":574200,"315/40R21":546700,"265/35R22":559900,"265/40R22":531300,"275/40R22":589600,"285/35R22":616000,"285/40R22":618200,"315/35R22":632500}},{"id":"hk-lt","brand":"한국","name":"반트라 LT / DT","code":"RA18·LT","veh":"van","tier":"economy","role":"primary","desc":"소형 화물·상용 전용 (고하중 내구)","source":"한국타이어 2026 공장도 기표가","prices":{"145/80R13":75900,"195/70R15":133100,"195/80R15":132000}},{"id":"nx-nprizs","brand":"넥센","name":"엔프리즈 S","code":"N'PRIZ S","veh":"sedan","tier":"advanced","role":"primary","desc":"사계절 고급형 주력 · 저소음·연비 우수 (구형 AH5/AH8 대체)","source":"넥센타이어 2026 공장도 기표가","prices":{"165/60R14":102300,"165/65R14":89100,"175/65R14":102300,"185/65R14":99000,"165/60R15":97900,"175/50R15":115500,"185/65R15":140800,"195/55R15":138600,"195/65R15":141900,"205/60R15":139700,"205/65R15":150700,"215/65R15":146300,"195/45R16":146300,"195/50R16":134200,"195/55R16":129800,"205/55R16":139700,"205/65R16":174900,"205/70R16":127600,"215/55R16":148500,"215/60R16":185900,"225/55R16":154000,"225/60R16":203500,"205/45R17":160600,"205/50R17":159500,"205/55R17":166100,"215/45R17":169400,"215/50R17":161700,"215/55R17":163900,"215/60R17":195800,"225/45R17":182600,"225/50R17":168300,"225/55R17":180400,"225/60R17":210100,"225/65R17":206800,"235/45R17":184800,"235/55R17":187000,"235/65R17":210100,"245/45R17":195800,"215/40R18":192500,"215/45R18":191400,"215/50R18":192500,"215/55R18":192500,"225/40R18":187000,"225/45R18":196900,"225/50R18":204600,"225/55R18":189200,"225/60R18":228800,"235/40R18":193600,"235/45R18":200200,"235/50R18":191400,"235/55R18":191400,"235/60R18":227700,"235/65R18":235400,"245/40R18":214500,"245/45R18":211200,"245/50R18":216700,"245/60R18":249700,"255/60R18":266200,"265/60R18":275000,"225/55R19":202400,"235/40R19":249700,"235/45R19":221100,"235/50R19":225500,"235/55R19":218900,"245/40R19":264000,"245/45R19":260700,"255/45R19":292600,"265/55R19":253000,"275/35R19":330000,"275/40R19":309100,"235/55R20":238700,"245/40R20":314600,"245/45R20":294800,"245/50R20":273900,"255/40R20":316800,"255/45R20":290400,"255/50R20":254100,"255/55R20":254100,"265/45R20":290400,"265/50R20":276100,"275/45R20":295900,"275/55R20":323400,"275/50R22":372900,"285/45R22":385000}},{"id":"nx-gtx","brand":"넥센","name":"로디안 GTX","code":"ROADIAN GTX","veh":"suv","tier":"advanced","role":"primary","desc":"SUV 고급형 주력 · 안정적 제동·긴 마일리지","source":"넥센타이어 2026 공장도 기표가","prices":{"235/75R15":141900,"205/70R16":124300,"215/65R16":145200,"215/70R16":140800,"225/65R16":168300,"235/60R16":201300,"235/70R16":157300,"215/60R17":193600,"215/65R17":198000,"225/60R17":203500,"225/65R17":201300,"235/55R17":183700,"235/60R17":215600,"235/65R17":206800,"245/65R17":214500,"215/45R18":172700,"215/55R18":168300,"225/55R18":181500,"225/60R18":223300,"235/55R18":185900,"235/60R18":225500,"235/65R18":228800,"245/60R18":242000,"255/55R18":206800,"255/60R18":259600,"265/60R18":267300,"225/55R19":198000,"235/45R19":214500,"235/50R19":223300,"235/55R19":216700,"245/45R19":223300,"255/50R19":228800,"255/55R19":223300,"275/55R19":278300,"235/55R20":233200,"245/45R20":256300,"245/50R20":266200,"255/45R20":286000,"255/50R20":251900,"255/55R20":246400,"265/45R20":281600,"265/50R20":268400,"275/40R20":289300,"275/45R20":287100,"275/55R20":313500,"275/40R22":314600,"275/50R22":361900,"285/45R22":374000}},{"id":"nx-supreme","brand":"넥센","name":"엔페라 슈프림","code":"N'FERA Supreme","veh":"both","tier":"premium","role":"primary","desc":"승용·SUV 프리미엄 플래그십 · 저소음·고속안정성 (구형 AU5/AU7 대체)","source":"넥센타이어 2026 공장도 기표가","prices":{"205/55R16":184800,"205/60R16":214500,"205/65R16":210100,"215/55R16":202400,"215/60R16":223300,"225/55R16":213400,"225/60R16":231000,"205/45R17":202400,"205/50R17":204600,"215/45R17":220000,"215/50R17":206800,"215/55R17":222200,"225/45R17":224400,"225/50R17":231000,"225/55R17":238700,"225/60R17":236500,"225/65R17":215600,"235/45R17":243100,"235/55R17":215600,"235/60R17":245300,"235/65R17":242000,"245/40R17":271700,"245/45R17":258500,"245/65R17":242000,"215/45R18":240900,"225/40R18":266200,"225/45R18":255200,"225/50R18":245300,"225/55R18":198000,"225/60R18":248600,"235/40R18":268400,"235/45R18":257400,"235/50R18":264000,"235/55R18":212300,"235/60R18":258500,"235/65R18":268400,"245/40R18":282700,"245/45R18":286000,"245/50R18":293700,"245/60R18":273900,"255/35R18":325600,"255/40R18":315700,"255/45R18":304700,"255/55R18":229900,"255/60R18":289300,"265/35R18":342100,"265/60R18":302500,"275/40R18":335500,"225/40R19":287100,"225/45R19":304700,"225/55R19":220000,"235/35R19":324500,"235/45R19":314600,"235/50R19":248600,"235/55R19":244200,"245/40R19":312400,"245/45R19":319000,"245/50R19":266200,"255/35R19":349800,"255/40R19":345400,"255/45R19":326700,"255/50R19":255200,"255/55R19":248600,"265/50R19":257400,"265/55R19":269500,"275/35R19":404800,"275/40R19":375100,"285/45R19":363000,"235/55R20":278300,"245/40R20":387200,"245/45R20":379500,"245/50R20":295900,"255/35R20":422400,"255/40R20":419100,"255/45R20":321200,"255/50R20":283800,"255/55R20":293700,"265/45R20":342100,"265/50R20":291500,"275/30R20":481800,"275/35R20":451000,"275/40R20":408100,"275/45R20":325600,"275/50R20":356400,"295/40R20":379500,"305/40R20":398200,"315/35R20":396000,"255/40R21":350900,"265/40R21":403700,"295/35R21":484000,"265/40R22":378400,"275/35R22":447700,"275/40R22":422400,"315/35R22":476300}},{"id":"nx-evroot","brand":"넥센","name":"엔페라 슈프림 EV ROOT","code":"EV ROOT","veh":"both","tier":"ev","role":"primary","desc":"EV·내연기관 공용 고성능 컴포트 · 흡음재(FOAM) 기본 적용","source":"넥센타이어 2026 공장도 기표가","prices":{"235/45R18":320100,"235/55R18":303600,"235/40R19":367400,"235/45R19":352000,"235/55R19":273900,"245/40R19":386100,"245/45R19":312400,"255/40R19":349800,"255/45R19":359700,"235/50R20":431200,"245/45R20":454300,"255/40R20":443300,"255/45R20":349800,"255/50R20":443300,"275/40R20":449900}},{"id":"nx-sup-s","brand":"넥센","name":"엔페라 슈프림 S (FOAM)","code":"Supreme S","veh":"both","tier":"ev","role":"alt","desc":"EV3·EV6·GN7 신차 출고용 흡음재(FOAM) 저소음 플래그십","source":"넥센타이어 2026 공장도 기표가","prices":{"225/55R18":292600,"235/65R18":295900,"215/50R19":257400,"235/55R19":260700,"245/45R19":388300}},{"id":"nx-lt","brand":"넥센","name":"CP321","code":"CP321","veh":"van","tier":"economy","role":"primary","desc":"소형 화물·상용 전용","source":"넥센타이어 2026 공장도 기표가","prices":{"145/80R13":74800}},{"id":"kh-ta51p","brand":"금호","name":"솔루스 어드밴스","code":"TA51+","veh":"sedan","tier":"advanced","role":"primary","desc":"사계절 고급형 신형 · 정숙성·마일리지 밸런스 (구형 TA31 대체)","source":"금호타이어 2026 공장도 기표가","prices":{"165/60R14":100100,"175/60R14":119900,"175/50R15":114400,"195/65R15":140800,"195/45R16":143000,"205/55R16":138600,"205/60R16":180400,"205/65R16":171600,"215/45R16":170500,"215/55R16":147400,"215/60R16":183700,"225/55R16":151800,"225/60R16":195800,"235/55R16":183700,"205/50R17":157300,"205/55R17":161700,"215/45R17":168300,"215/50R17":159500,"215/55R17":161700,"215/60R17":198000,"225/45R17":180400,"225/50R17":167200,"225/55R17":178200,"235/55R17":184800,"245/45R17":187000,"215/40R18":203500,"215/45R18":189200,"225/40R18":185900,"225/45R18":195800,"225/55R18":188100,"235/40R18":192500,"235/45R18":199100,"235/50R18":189200,"245/40R18":217800,"245/45R18":206800,"245/50R18":213400,"235/35R19":253000,"245/40R19":256300,"245/45R19":251900,"275/35R19":320100,"275/40R19":301400}},{"id":"kh-ta21","brand":"금호","name":"솔루스 TA21","code":"TA21","veh":"both","tier":"economy","role":"primary","desc":"금호 가성비 실속형 주력 · 13~18인치 경제적 사계절","source":"금호타이어 2026 공장도 기표가","prices":{"155/70R13":71500,"165/60R14":92400,"165/65R14":79200,"175/65R14":92400,"185/65R14":92400,"165/60R15":88000,"175/50R15":103400,"185/60R15":129800,"185/65R15":127600,"195/60R15":123200,"195/65R15":132000,"205/60R15":128700,"205/65R15":138600,"195/45R16":132000,"205/55R16":124300,"205/60R16":166100,"205/65R16":155100,"215/60R16":171600,"225/60R16":187000,"225/70R16":137500,"255/65R16":190300,"205/55R17":155100,"215/45R17":155100,"215/50R17":151800,"215/55R17":150700,"225/45R17":169400,"225/50R17":158400,"225/55R17":167200,"235/60R17":209000,"225/45R18":181500,"225/55R18":178200,"235/45R18":184800,"245/45R18":198000}},{"id":"kh-ta91p","brand":"금호","name":"마제스티 솔루스 엣지","code":"TA91+","veh":"sedan","tier":"premium","role":"primary","desc":"프리미엄 컴포트 신형 (단종 마제스티9 TA91 후속)","source":"금호타이어 2026 공장도 기표가","prices":{"205/45R17":199100,"205/55R17":189200,"215/45R17":192500,"215/50R17":184800,"215/55R17":193600,"225/45R17":205700,"225/50R17":198000,"225/55R17":209000,"235/45R17":236500,"235/55R17":217800,"245/45R17":240900,"225/45R18":226600,"235/45R18":226600,"245/40R18":262900,"245/45R18":249700,"245/50R18":258500,"275/40R18":292600,"225/40R19":258500,"245/40R19":286000,"245/45R19":282700,"255/35R19":326700,"255/45R19":319000,"275/35R19":354200,"275/40R19":333300,"245/40R20":341000,"245/45R20":339900,"275/35R20":396000,"275/40R20":355300}},{"id":"kh-ta92","brand":"금호","name":"마제스티 X 솔루스","code":"TA92","veh":"sedan","tier":"premium","role":"alt","desc":"최상급 플래그십 · 오토뷰 2026 종합 1위 (흡음재 규격 다수)","source":"금호타이어 2026 공장도 기표가","prices":{"215/50R17":220000,"215/55R17":242000,"225/50R17":247500,"225/55R17":258500,"225/45R18":284350,"225/55R18":261800,"235/45R18":290400,"235/60R18":266200,"245/40R18":291500,"245/45R18":320650,"275/40R18":341000,"225/40R19":309760,"235/45R19":325600,"235/55R19":261910,"245/40R19":349690,"245/45R19":363000,"245/50R19":387200,"255/35R19":360800,"255/40R19":352000,"265/55R19":309430,"275/35R19":414700,"275/40R19":385000,"245/40R20":435600,"245/45R20":419870,"255/50R20":326700,"265/50R20":355300,"275/35R20":462000,"275/40R20":484000,"275/45R20":429000,"255/40R21":415800,"275/45R21":423500,"265/40R22":434500}},{"id":"kh-hp51","brand":"금호","name":"크루젠 HP51","code":"HP51","veh":"suv","tier":"advanced","role":"primary","desc":"SUV 고급형 현행 주력 · 승차감·정숙성 개선 (구형 KL33 대체)","source":"금호타이어 2026 공장도 기표가","prices":{"225/65R16":147400,"225/70R16":151800,"235/60R16":182600,"225/60R17":188100,"235/55R17":176000,"235/60R17":196900,"215/45R18":157300,"215/50R18":149600,"215/55R18":155100,"225/55R18":166100,"225/60R18":202400,"235/55R18":177100,"235/60R18":202400,"245/60R18":220000,"255/55R18":188100,"255/60R18":234300,"265/60R18":244200,"225/55R19":188100,"235/50R19":202400,"235/55R19":196900,"245/45R19":202400,"255/50R19":206800,"255/55R19":195800,"245/50R20":242000,"255/45R20":266200,"255/50R20":227700,"265/50R20":245300}},{"id":"kh-hp72","brand":"금호","name":"크루젠 GT PRO","code":"HP72","veh":"suv","tier":"premium","role":"primary","desc":"SUV 프리미엄 신형 · 18~22인치 고급 주행성 (구형 HP71 후속)","source":"금호타이어 2026 공장도 기표가","prices":{"215/55R18":192500,"225/55R18":200200,"225/60R18":253000,"235/55R18":213400,"235/60R18":254100,"245/60R18":278300,"255/55R18":233200,"255/60R18":294800,"265/60R18":305800,"235/55R19":239800,"245/45R19":248600,"255/55R19":249700,"265/50R19":259600,"265/55R19":275000,"285/45R19":301400,"245/50R20":293700,"255/45R20":319000,"255/50R20":279400,"255/55R20":297000,"265/45R20":346500,"265/50R20":288200,"275/40R20":324500,"275/45R20":328900,"275/50R20":343200,"285/40R20":364100,"295/40R20":385000,"305/40R20":404800,"315/35R20":360800,"245/45R21":337700,"255/40R21":356400,"265/40R21":366300,"265/45R21":391600,"275/40R21":382800,"275/45R21":367400,"315/40R21":424600,"265/40R22":375100,"275/40R22":424600,"285/40R22":444400,"285/45R22":423500,"315/35R22":467500}},{"id":"kh-va91","brand":"금호","name":"이노뷔 프리미엄","code":"EnnoV VA91","veh":"both","tier":"ev","role":"primary","desc":"EV 특화 고하중(HLC)·흡음재(FOAM) 올시즌 (내연기관·HEV 공용 가능)","source":"금호타이어 2026 공장도 기표가","prices":{"225/60R18":272800,"235/45R18":317900,"215/50R19":257400,"235/40R19":364100,"235/55R19":271700,"245/45R19":310200,"255/45R19":356400,"255/50R19":309100,"245/40R20":418000,"245/45R20":451000,"255/40R20":438900,"255/45R20":347600,"285/40R20":511500,"245/35R21":547800,"255/40R21":360800}},{"id":"kh-lt","brand":"금호","name":"포트란 KC53 / KC55","code":"KC53·55","veh":"van","tier":"economy","role":"primary","desc":"소형 화물·상용 전용","source":"금호타이어 2026 공장도 기표가","prices":{"145/80R13":77000,"195/80R15":133100}}],"discontinuedExcluded":[{"brand":"한국","excluded":"키너지 EX (H308), 벤투스 S1 노블2 (H452), 다이나프로 HL3·HP2","replacedBy":"키너지 ST AS (H318) · 벤투스 S2 AS (H462) · 다이나프로 HP3 (RA55) / HPX (RA43) · 아이온 에보 AS (EV)"},{"brand":"금호","excluded":"솔루스 TA31, 마제스티9 (TA91), 크루젠 프리미엄 (KL33), 크루젠 HP71","replacedBy":"솔루스 어드밴스 (TA51+) · 마제스티 엣지 (TA91+) / X (TA92) · 크루젠 HP51 / GT PRO (HP72) · 이노뷔 프리미엄 (EV)"},{"brand":"넥센","excluded":"엔프리즈 AH5·AH8, 엔페라 AU5·구형 AU7","replacedBy":"엔프리즈 S · 로디안 GTX · 엔페라 슈프림 · 엔페라 슈프림 EV ROOT (EV)"}]};

  /* ==========================================================================
     전 차종(국산 982대 + 수입 60대) 엔진오일 권장규격 & 매장 보유오일 매칭 엔진
     · C4 (르노 RN0720), C5 (0W-20), 0W-40 (포르쉐 C40), PSA B71 2312 등 특수규격 강조
     · 매장 보유 오일과 미매칭(호환 불가) 시 빨간색 경고 및 별도 발주 안내
     ========================================================================== */
  var OIL_CAPS = {
    /* 국산 보유 오일 16종 (data.js 기준) */
    'kixx-gx5-5w30':     { visc:['5W-30'], api:true, gas:true },
    'kixx-gx7-5w20':     { visc:['5W-20'], api:true, gas:true },
    'kixx-gx7-5w30':     { visc:['5W-30'], api:true, gas:true, dexos1:true },
    'kixx-gx7-0w20':     { visc:['0W-20'], api:true, gas:true, hyb:true, dexos1:true },
    'ao-classic-gas':    { visc:['5W-30'], api:true, gas:true },
    'agip-p1-5w30':      { visc:['5W-30'], api:true, gas:true, a3b4:true, euroGas:true },
    'kixx-d1-5w30':      { visc:['5W-30'], dsl:true, c2:true, c3:true, dexos2:true },
    'ao-classic-diesel': { visc:['5W-30'], dsl:true, c2:true, c3:true },
    'agip-p1-c23':       { visc:['5W-30'], gas:true, dsl:true, c2:true, c3:true, euro:true, rn17:true, dexos2:true },
    'kixx-lpg-10w30':    { visc:['10W-30'], api:true, lpg:true },
    'kixx-hybrid-0w20':  { visc:['0W-20'], api:true, gas:true, hyb:true, dexos1:true },
    'castrol-gtx-5w30':  { visc:['5W-30'], api:true, gas:true, dsl:true, c2:true, c3:true, dexos2:true },
    'castrol-edge-0w30': { visc:['0W-30'], gas:true, dsl:true, c2:true, c3:true, euro:true },
    'castrol-edge-5w30': { visc:['5W-30'], gas:true, dsl:true, c3:true, euro:true, rn17:true, dexos2:true },
    'castrol-edge-0w20': { visc:['0W-20'], api:true, gas:true, dsl:true, hyb:true, c5:true, euroC5:true, dexos1:true },
    'voltronic-5w30':    { visc:['5W-30'], api:true, gas:true, dsl:true, c3:true, euro:true, rn17:true, dexos2:true },
    /* 수입차 전용 라인업 6종 */
    'imp-kixx-gas':      { visc:['5W-30'], api:true, gas:true },
    'imp-kixx-dsl':      { visc:['5W-30'], dsl:true, c3:true },
    'imp-gtx':           { visc:['5W-30'], api:true, gas:true, dsl:true, c2:true, c3:true },
    'imp-kixx-hyb':      { visc:['0W-20'], api:true, gas:true, hyb:true },
    'imp-aop1':          { visc:['5W-30'], api:true, gas:true, dsl:true, a3b4:true, c2:true, c3:true, euro:true, euroGas:true },
    'imp-edge':          { visc:['5W-30','0W-20'], api:true, gas:true, dsl:true, hyb:true, c3:true, c5:true, euro:true, euroC5:true, euroGas:true }
  };

  function parseYearMax(yr){
    if(!yr) return 0;
    var m = String(yr).match(/(20\d\d|19\d\d)/g);
    if(!m || !m.length) return 0;
    if(/–$|-$|~$/.test(String(yr).trim())) return Math.max(2024, parseInt(m[m.length-1], 10));
    return parseInt(m[m.length-1], 10);
  }
  function parseYearMin(yr){
    if(!yr) return 0;
    var m = String(yr).match(/(20\d\d|19\d\d)/g);
    return (m && m.length) ? parseInt(m[0], 10) : 0;
  }

  function resolveOilSpec(c, fuelOverride) {
    if (!c) return null;
    var fu = fuelOverride || c.fu || '';
    var name = (c.dn || c.n || '');
    var n = name.replace(/\s+/g, '');
    var m = c.m || '';
    var yMin = parseYearMin(c.yr);
    var yMax = parseYearMax(c.yr);

    /* ---------- 1) 수입차 60종 ---------- */
    if (c.isImport) {
      var sp = c.spec || '';
      var vi = c.visc || '';
      var id = c.id || '';

      /* 1-A. 매장 보유 오일 미매칭 수입차 (별도 발주 필수) */
      if (/Porsche C40/i.test(sp) || /0W-40/.test(vi)) {
        return {
          spec: sp, visc: vi, special: 'SPECIAL', specialLabel: '특수규격 C40 · 0W-40',
          shopMatch: 'none',
          stockAlert: '매장 보유 오일 중 Porsche C40 (0W-40) 규격 오일이 없습니다 — 별도 발주 필요',
          note: c.recNote || '포르쉐 V8 터보 전용 Porsche C40 0W-40 승인 오일을 별도 발주해 주입하세요.',
          recIds: [],
          checkOil: function(){ return { status:'mismatch', badge:'C40 0W-40 미매칭', reason:'매장 보유 오일 중 Porsche C40 (0W-40) 규격이 없습니다. 별도 발주가 필요합니다.' }; }
        };
      }
      if (/PSA B71 2312/i.test(sp)) {
        return {
          spec: sp + ' (ACEA C2)', visc: '0W-30', special: 'SPECIAL', specialLabel: '특수규격 PSA C2 · 0W-30',
          shopMatch: 'none',
          stockAlert: '매장 보유 오일 중 푸조 PSA B71 2312 (0W-30 C2) 공식 승인 오일이 없습니다 — 별도 발주 필요',
          note: '푸조·시트로엥 BlueHDi/PureTech는 PSA B71 2312 전용 0W-30 C2 규격 필수입니다. 일반 5W-30·0W-20 주입 시 DPF/습식벨트 손상 위험이 있습니다.',
          recIds: [],
          checkOil: function(){ return { status:'mismatch', badge:'PSA B71 2312 미매칭', reason:'푸조 전용 PSA B71 2312 (0W-30 C2) 승인 오일은 매장 미보유입니다. 별도 발주하세요.' }; }
        };
      }
      if (/STJLR\.03\.5007/i.test(sp)) {
        return {
          spec: sp + ' (ACEA C2)', visc: '0W-30', special: 'SPECIAL', specialLabel: '특수규격 JLR C2 · 0W-30',
          shopMatch: 'none',
          stockAlert: '매장 보유 수입차 오일 중 STJLR.03.5007 (0W-30 C2) 공식 승인 오일이 없습니다 — 별도 발주 필요',
          note: '랜드로버 2.0 인제니움은 STJLR.03.5007 전용 0W-30 C2 규격이 권장됩니다 (매장 보유 5W-30/0W-20 미매칭 · 별도 발주 권장).',
          recIds: [],
          checkOil: function(){ return { status:'mismatch', badge:'JLR 0W-30 C2 미매칭', reason:'랜드로버 STJLR.03.5007 (0W-30 C2) 전용 오일은 별도 발주가 필요합니다.' }; }
        };
      }

      /* 1-B. ACEA C5 (0W-20) 전용 수입차 — 캐스트롤 엣지 0W-20 C5만 매칭! */
      if (/MB 229\.71|VCC RBS0-2AE|STJLR\.03\.5006/i.test(sp) || (/VW 508\.00/i.test(sp) && !/504\.00/i.test(sp))) {
        return {
          spec: 'ACEA C5 · ' + sp, visc: '0W-20', special: 'C5', specialLabel: '특수규격 ACEA C5',
          shopMatch: 'ok',
          stockAlert: '',
          note: 'ACEA C5 0W-20 전용 규격입니다. 매장 보유 오일 중 캐스트롤 엣지(0W-20 C5)만 정확히 매칭됩니다. 일반 5W-30·하이브리드 0W-20은 C5 미충족입니다.',
          recIds: ['imp-edge'],
          checkOil: function(oid){
            if(oid === 'imp-edge' || oid === 'castrol-edge-0w20') return { status:'match', badge:'C5 규격 일치', reason:'' };
            return { status:'mismatch', badge:'C5 규격 미매칭', reason:'이 차량은 ACEA C5 (' + sp + ' · 0W-20) 전용입니다. 캐스트롤 엣지 0W-20 C5만 매칭됩니다.' };
          }
        };
      }

      /* 1-C. C5(0W-20) + C3(5W-30) 병용 허용 유럽차 (BMW LL-17FE+·04, VW 508/504, Porsche C20/C30) */
      if (/LL-17FE\+|508\.00|Porsche C30/i.test(sp)) {
        return {
          spec: sp + ' (ACEA C5 / C3)', visc: vi, special: 'C5', specialLabel: 'C5 · C3 겸용 유럽규격',
          shopMatch: 'ok',
          stockAlert: '',
          note: '신형 연식(GPF 장착)은 ACEA C5 0W-20, 일반/고주행은 ACEA C3 5W-30(LL-04/504/C30)을 적용합니다. 유럽 OEM 승인 오일(캐스트롤 엣지·a/O P1)만 매칭됩니다.',
          recIds: ['imp-aop1', 'imp-edge'],
          checkOil: function(oid){
            if(oid === 'imp-edge') return { status:'match', badge:'C5/C3 일치', reason:'' };
            if(oid === 'imp-aop1') return { status:'allow', badge:'C3 5W-30 호환', reason:'5W-30(LL-04/504) 규격으로 호환됩니다. 0W-20 C5 지정 연식은 캐스트롤 엣지 0W-20 C5를 권장합니다.' };
            return { status:'mismatch', badge:'유럽규격 미매칭', reason: sp + ' 유럽 OEM 승인 규격 미충족 오일입니다.' };
          }
        };
      }

      /* 1-D. 일본 하이브리드 (렉서스·토요타·혼다 0W-16 / 0W-20 API SP·GF-6A) */
      if (c.fu === 'h' && /API SP|ILSAC/i.test(sp)) {
        var has016 = /0W-16/.test(vi);
        return {
          spec: sp, visc: vi, special: has016 ? 'SPECIAL' : '', specialLabel: has016 ? '초저점도 0W-16 / 0W-20' : '',
          shopMatch: 'ok',
          stockAlert: '',
          note: has016
            ? '최신 토요타/렉서스 하이브리드는 0W-16 또는 0W-20 (API SP·GF-6A) 권장입니다. 매장 보유 킥스 하이브리드 0W-20·캐스트롤 엣지 0W-20이 매칭되며 5W-30은 고점도 미매칭입니다.'
            : '일본 하이브리드 0W-20 (API SP·GF-6A) 전용입니다. 킥스 하이브리드 0W-20 또는 캐스트롤 엣지 0W-20을 사용하세요.',
          recIds: ['imp-kixx-hyb', 'imp-edge'],
          checkOil: function(oid){
            if(oid === 'imp-kixx-hyb') return { status:'match', badge:'0W-20 규격 일치', reason:'' };
            if(oid === 'imp-edge') return { status:'match', badge:'0W-20 규격 일치', reason:'' };
            return { status:'mismatch', badge:'0W-20 점도 미매칭', reason:'하이브리드 저점도(' + vi + ') 차량입니다. 5W-30 오일은 점도 미매칭입니다.' };
          }
        };
      }

      /* 1-E. 미국 가솔린 (포드·지프 API SP·GF-6) */
      if (/API SP/i.test(sp)) {
        var is0w20 = /0W-20/.test(vi);
        return {
          spec: sp, visc: vi, special: '', specialLabel: '',
          shopMatch: 'ok',
          stockAlert: '',
          note: c.recNote || (is0w20 ? '0W-20/5W-20 저점도 가솔린 규격입니다.' : 'API SP·ILSAC GF-6 가솔린 5W-30 규격입니다.'),
          recIds: is0w20 ? ['imp-edge', 'imp-kixx-hyb'] : ['imp-aop1', 'imp-gtx', 'imp-kixx-gas', 'imp-edge'],
          checkOil: function(oid){
            if(is0w20){
              if(oid==='imp-kixx-hyb' || oid==='imp-edge') return { status:'match', badge:'0W-20 일치', reason:'' };
              return { status:'mismatch', badge:'저점도 미매칭', reason:'이 차량은 0W-20/5W-20 저점도 규격입니다. 5W-30은 권장 점도와 다릅니다.' };
            }
            if(oid==='imp-kixx-dsl') return { status:'mismatch', badge:'디젤용 미매칭', reason:'가솔린 차량입니다. 디젤 전용 오일은 미매칭입니다.' };
            if(oid==='imp-kixx-hyb') return { status:'mismatch', badge:'점도 미매칭', reason:'5W-30 권장 가솔린 차량입니다. 0W-20 하이브리드 오일은 점도가 낮습니다.' };
            return { status:'match', badge:'규격 일치', reason:'' };
          }
        };
      }

      /* 1-F. 유럽차 디젤/가솔린 (MB 229.51/52, BMW LL-04, VW 504/507 = ACEA C3 / MB 229.5, LL-01 = A3/B4) */
      var isEuroDsl = (c.fu === 'd' || /229\.51|229\.52|LL-04|504\.00|507\.00/i.test(sp));
      var isA3B4 = /229\.5(?!1|2)|LL-01/i.test(sp) && !isEuroDsl;
      var fullSpec = sp + (isEuroDsl ? ' (ACEA C3)' : (isA3B4 ? ' (ACEA A3/B4)' : ''));
      return {
        spec: fullSpec, visc: vi, special: '', specialLabel: '',
        shopMatch: 'ok',
        stockAlert: '',
        note: c.recNote || (isEuroDsl
          ? '유럽차 DPF/GPF 대응 ' + sp + ' (ACEA C3 5W-30) 규격입니다. 캐스트롤 엣지·a/O P1이 정확히 매칭됩니다.'
          : '유럽 가솔린 ' + sp + ' (ACEA A3/B4) 규격입니다. a/O P1·캐스트롤 엣지가 매칭됩니다.'),
        recIds: ['imp-aop1', 'imp-edge', 'imp-gtx'],
        checkOil: function(oid){
          if(oid === 'imp-edge' || oid === 'imp-aop1') return { status:'match', badge:'유럽규격 일치', reason:'' };
          if(oid === 'imp-gtx') return { status:'allow', badge:'C2/C3 호환', reason:'기본 C2/C3 합성유이나 공식 유럽 OEM(' + sp + ') 인증은 캐스트롤 엣지·a/O P1을 권장합니다.' };
          if(oid === 'imp-kixx-dsl' && c.fu === 'd') return { status:'allow', badge:'C3 일반 호환', reason:'일반 ACEA C3 디젤유입니다. 공식 ' + sp + ' 승인 오일은 캐스트롤 엣지·a/O P1입니다.' };
          return { status:'mismatch', badge:'유럽규격 미매칭', reason: sp + ' 유럽차 권장규격에 맞지 않는 오일입니다.' };
        }
      };
    }

    /* ---------- 2) 국산차 982대 (연료 선택에 따라 동적 계산) ---------- */
    if (!fu) {
      return {
        spec: '연료 선택 필요', visc: '연료별 확인', special: '', specialLabel: '',
        shopMatch: 'ok', stockAlert: '',
        note: '차종명에 연료 표기가 없어 아래에서 연료(가솔린·디젤·LPG·하이브리드)를 선택하면 정확한 권장규격과 보유 오일 매칭 여부가 표시됩니다.',
        recIds: [],
        checkOil: function(){ return { status:'allow', badge:'연료 먼저 선택', reason:'' }; }
      };
    }

    /* 2-A. 🚨 르노삼성 디젤 전 차종 — ACEA C4 (Renault RN0720) → 매장 보유 오일 0개! RED 경보! */
    if (m === '르노삼성' && fu === 'd') {
      return {
        spec: 'ACEA C4 (Renault RN0720)', visc: '5W-30',
        special: 'C4', specialLabel: '특수규격 ACEA C4',
        shopMatch: 'none',
        stockAlert: '매장 보유 오일 중 ACEA C4 (RN0720) 규격 오일이 없습니다 — 별도 발주 필요!',
        note: '르노 dCi 디젤(QM3·QM5·QM6·SM3·SM5·SM6 디젤)은 초저회분(Low-SAPS ≤0.5%) ACEA C4 · RN0720 전용입니다. 매장 보유 일반 C2/C3 디젤오일 주입 시 DPF 막힘·손상 위험이 있어 반드시 C4 전용 오일을 별도 발주하세요.',
        recIds: [],
        checkOil: function(){
          return { status:'mismatch', badge:'C4 규격 미매칭', reason:'르노 dCi는 ACEA C4 (RN0720) 필수입니다. 매장 보유 오일(C2/C3 포함)은 모두 C4 미충족입니다.' };
        }
      };
    }

    /* 2-B. 🚨 르노삼성 SM6 1.8 터보 — RN17 RSA 0W-40 (매장 0W-40 미보유!) */
    if (m === '르노삼성' && /SM6.*1\.8/.test(n)) {
      return {
        spec: 'Renault RN17 RSA (ACEA C3)', visc: '0W-40',
        special: 'SPECIAL', specialLabel: '특수규격 RN17 RSA · 0W-40',
        shopMatch: 'none',
        stockAlert: '매장 보유 오일 중 RN17 RSA (0W-40) 규격 오일이 없습니다 — 별도 발주 필요!',
        note: 'SM6 TCe 300(1.8 터보)은 고성능 0W-40 RN17 RSA 전용 오일이 필요합니다. 매장 미보유 점도이므로 별도 발주하세요.',
        recIds: [],
        checkOil: function(){
          return { status:'mismatch', badge:'0W-40 미매칭', reason:'SM6 1.8 터보는 0W-40 (RN17 RSA) 전용입니다. 매장 보유 오일은 모두 미매칭입니다.' };
        }
      };
    }

    /* 2-C. ⚡ 르노삼성 그랑 콜레오스 / XM3 E-TECH — ACEA C5 (0W-20) 전용! */
    if (m === '르노삼성' && (/그랑콜레오스|E-TECH/i.test(n))) {
      var isGK = /그랑콜레오스/.test(n);
      return {
        spec: isGK ? 'ACEA C5 (Volvo VCC RBS0-2AE)' : 'ACEA C5 (Renault RN17 FE)',
        visc: '0W-20',
        special: 'C5', specialLabel: '특수규격 ACEA C5',
        shopMatch: 'ok',
        stockAlert: '',
        note: (isGK ? '그랑 콜레오스(CMA 플랫폼)' : 'XM3 E-TECH 하이브리드') + '는 ACEA C5 0W-20 특수 저점도 규격입니다. 매장 보유 오일 중 Castrol EDGE 0W-20 C5만 정확히 매칭됩니다.',
        recIds: ['castrol-edge-0w20'],
        checkOil: function(oid){
          if(oid === 'castrol-edge-0w20') return { status:'match', badge:'C5 규격 일치', reason:'' };
          return { status:'mismatch', badge:'C5 규격 미매칭', reason:'ACEA C5 0W-20 전용 차량입니다. 매장 보유 중 Castrol EDGE 0W-20 C5만 매칭됩니다.' };
        }
      };
    }

    /* 2-D. 르노삼성 XM3 TCe 260 / SM6 1.3 터보 — Renault RN17 (ACEA C3 5W-30) */
    if (m === '르노삼성' && (/TCe260|1\.3터보/i.test(n))) {
      return {
        spec: 'Renault RN17 (ACEA C3)', visc: '5W-30',
        special: 'SPECIAL', specialLabel: 'GPF 유럽규격 RN17 · C3',
        shopMatch: 'ok',
        stockAlert: '',
        note: '1.3 TCe 터보(GPF 장착)는 Renault RN17 (ACEA C3 5W-30) 규격이 필요합니다. 일반 가솔린 오일(API SP 단독)은 GPF 회분 기준 미달로 미매칭입니다.',
        recIds: ['agip-p1-c23', 'castrol-edge-5w30', 'voltronic-5w30', 'castrol-gtx-5w30'],
        checkOil: function(oid){
          var cap = OIL_CAPS[oid];
          if(cap && cap.rn17) return { status:'match', badge:'C3/RN17 호환', reason:'' };
          if(cap && cap.c3 && cap.visc.indexOf('5W-30')>=0) return { status:'allow', badge:'C3 5W-30 호환', reason:'ACEA C3 5W-30 기반이나 공식 RN17 승인 오일(a/O P1 C2/C3·Castrol EDGE)을 우선 권장합니다.' };
          return { status:'mismatch', badge:'C3/RN17 미매칭', reason:'GPF 장착 1.3 터보 차량은 ACEA C3 (RN17) 5W-30 규격이 필요합니다.' };
        }
      };
    }

    /* 2-E. ⚡ 현대·기아·제네시스 최신 스마트스트림 디젤 (2020+ R2/D2.2·D2.0·D3.0·U3 1.6D) — ACEA C5 (0W-20 권장) */
    var isHkC5Diesel = (fu === 'd' && /^(현대|기아|제네시스)$/.test(m) && (
      /쏘렌토.*MQ4|카니발.*KA4|투싼.*NX4|스포티지.*NQ5|G80.*RG3|GV70|GV80|스타리아/.test(n) ||
      (/뉴?스포티지QL.*1\.6|더뉴투싼.*1\.6|셀토스.*1\.6/.test(n)) ||
      (/싼타페TM.*2\.2|팰리세이드.*2\.2|모하비더마스터/.test(n) && yMax >= 2020)
    ));
    if (isHkC5Diesel) {
      var isPureC5 = /쏘렌토.*MQ4|카니발.*KA4|투싼.*NX4|스포티지.*NQ5|G80.*RG3|GV70|GV80|스타리아|셀토스.*1\.6|스포티지QL.*1\.6|투싼.*1\.6/.test(n);
      return {
        spec: isPureC5 ? 'ACEA C5 (0W-20 권장 · C2/C3 보조)' : 'ACEA C5 / C2·C3 (유로6D DPF)',
        visc: isPureC5 ? '0W-20 (또는 5W-30 C2/C3)' : '0W-20 / 5W-30',
        special: 'C5', specialLabel: '특수규격 ACEA C5 권장',
        shopMatch: 'ok',
        stockAlert: '',
        note: '스마트스트림 신형 디젤(유로6D·DPF+SCR)은 연비·냉간보호 최적화 규격인 ACEA C5 0W-20(Castrol EDGE 0W-20 C5)이 1순위 권장입니다. 일반 ACEA C2/C3 5W-30도 제작사 보조 허용되나, 가솔린·LPG 오일은 절대 주입 불가입니다.',
        recIds: ['castrol-edge-0w20', 'agip-p1-c23', 'kixx-d1-5w30', 'ao-classic-diesel', 'castrol-edge-0w30', 'castrol-edge-5w30', 'castrol-gtx-5w30'],
        checkOil: function(oid){
          var cap = OIL_CAPS[oid];
          if(oid === 'castrol-edge-0w20') return { status:'match', badge:'C5 0W-20 1순위 일치', reason:'' };
          if(cap && (cap.c2 || cap.c3) && cap.dsl) return { status:'allow', badge:'C2/C3 보조 허용', reason:'제작사 보조 허용 규격(C2/C3)이나, 신형 스마트스트림 디젤 1순위 권장은 ACEA C5 0W-20(Castrol EDGE 0W-20 C5)입니다.' };
          return { status:'mismatch', badge:'C5/DPF 미매칭', reason:'디젤 DPF(ACEA C5/C2/C3) 미충족 오일입니다. 가솔린·LPG 오일 주입 시 DPF가 손상됩니다.' };
        }
      };
    }

    /* 2-F. 쉐보레 디젤 (GM dexos2 · ACEA C3 5W-30) */
    if (m === '쉐보레' && fu === 'd') {
      return {
        spec: 'GM dexos2 (ACEA C3)', visc: '5W-30',
        special: '', specialLabel: '',
        shopMatch: 'ok', stockAlert: '',
        note: '쉐보레 디젤은 GM dexos2 (ACEA C3 5W-30) 규격이 필요합니다. C2/C3 5W-30 디젤·겸용 오일이 매칭됩니다.',
        recIds: ['agip-p1-c23', 'kixx-d1-5w30', 'castrol-gtx-5w30', 'castrol-edge-5w30', 'ao-classic-diesel'],
        checkOil: function(oid){
          var cap = OIL_CAPS[oid];
          if(cap && (cap.dexos2 || (cap.c3 && cap.visc.indexOf('5W-30')>=0))) return { status:'match', badge:'dexos2/C3 일치', reason:'' };
          if(cap && cap.c3) return { status:'allow', badge:'C3 점도 확인', reason:'C3 규격이나 표준 점도는 5W-30입니다.' };
          return { status:'mismatch', badge:'dexos2/C3 미매칭', reason:'쉐보레 디젤(GM dexos2 · ACEA C3 5W-30) 규격에 맞지 않습니다.' };
        }
      };
    }

    /* 2-G. 쉐보레 신형 E-Turbo 1.2T/1.35T/1.5T (GM dexos1 Gen3 · 0W-20) */
    if (m === '쉐보레' && fu === 'g' && (/트랙스크로스|트레일블레이저|더뉴말리부.*1\.35|이쿼녹스.*1\.5/.test(n))) {
      return {
        spec: 'GM dexos1 Gen3 (API SP)', visc: '0W-20',
        special: 'SPECIAL', specialLabel: '저점도 dexos1 · 0W-20',
        shopMatch: 'ok', stockAlert: '',
        note: '쉐보레 E-Turbo(1.2/1.35/1.5 터보)는 LSPI 방지용 GM dexos1 Gen3 0W-20 규격이 지정되어 있습니다. 5W-30·디젤·LPG 오일은 미매칭입니다.',
        recIds: ['kixx-gx7-0w20', 'castrol-edge-0w20', 'kixx-hybrid-0w20'],
        checkOil: function(oid){
          var cap = OIL_CAPS[oid];
          if(cap && cap.visc.indexOf('0W-20')>=0 && cap.dexos1) return { status:'match', badge:'0W-20 규격 일치', reason:'' };
          return { status:'mismatch', badge:'0W-20 dexos1 미매칭', reason:'쉐보레 신형 터보는 GM dexos1 0W-20 전용입니다. 5W-30·디젤·LPG 오일은 미매칭입니다.' };
        }
      };
    }

    /* 2-H. 쌍용/KGM 디젤 (MB 229.51/229.52 · ACEA C2/C3) */
    if (m === '쌍용' && fu === 'd') {
      var isC300 = /코란도\(C300\)|베리뉴티볼리/.test(n);
      return {
        spec: isC300 ? 'MB 229.52 (ACEA C2/C3)' : (yMax >= 2008 || yMin >= 2008 ? 'MB 229.51 (ACEA C2/C3)' : 'MB 229.3 / ACEA B4'),
        visc: isC300 ? '0W-30 / 5W-30' : '5W-30',
        special: '', specialLabel: '',
        shopMatch: 'ok', stockAlert: '',
        note: isC300 ? '코란도(C300)·티볼리 1.6D(유로6D)는 MB 229.52 (ACEA C2/C3 0W-30/5W-30) 규격입니다.' : '쌍용/KGM 디젤은 MB 229.51 (ACEA C2/C3 5W-30) 규격이 권장됩니다.',
        recIds: isC300 ? ['agip-p1-c23', 'castrol-edge-0w30', 'kixx-d1-5w30', 'ao-classic-diesel', 'castrol-gtx-5w30'] : ['agip-p1-c23', 'kixx-d1-5w30', 'ao-classic-diesel', 'castrol-gtx-5w30', 'castrol-edge-5w30'],
        checkOil: function(oid){
          var cap = OIL_CAPS[oid];
          if(cap && (cap.c2 || cap.c3) && cap.dsl) return { status:'match', badge:'C2/C3 규격 일치', reason:'' };
          return { status:'mismatch', badge:'디젤 C2/C3 미매칭', reason:'디젤 DPF(ACEA C2/C3) 규격에 맞지 않는 오일입니다.' };
        }
      };
    }

    /* 2-I. 쌍용/KGM 최신 1.5 터보 가솔린 (토레스·액티언·코란도 C300·베리뉴 티볼리) */
    if (m === '쌍용' && fu === 'g' && /토레스|액티언|코란도\(C300\)|베리뉴티볼리/.test(n)) {
      return {
        spec: 'API SP · ILSAC GF-6 (터보 직분사)', visc: '0W-30 / 5W-30',
        special: '', specialLabel: '',
        shopMatch: 'ok', stockAlert: '',
        note: 'KGM 1.5 T-GDI는 API SP(LSPI 대응) 0W-30 또는 5W-30 규격을 권장합니다.',
        recIds: ['agip-p1-5w30', 'kixx-gx7-5w30', 'castrol-edge-0w30', 'ao-classic-gas', 'castrol-gtx-5w30'],
        checkOil: function(oid){
          var cap = OIL_CAPS[oid];
          if(cap && cap.gas && (cap.visc.indexOf('0W-30')>=0 || cap.visc.indexOf('5W-30')>=0)) return { status:'match', badge:'규격 일치', reason:'' };
          return { status:'mismatch', badge:'규격/점도 미매칭', reason:'KGM 1.5 터보는 0W-30/5W-30 API SP 가솔린 오일이 필요합니다.' };
        }
      };
    }

    /* 2-J. 하이브리드 전 차종 (현대·기아·제네시스·쌍용·쉐보레 등) — 0W-20 API SP · ILSAC GF-6A */
    if (fu === 'h') {
      var is016Opt = /쏘나타.*DN8|아반떼.*CN7|K5.*DL3|니로.*SG2|코나.*SX2/.test(n);
      return {
        spec: 'API SP · ILSAC GF-6A (하이브리드 전용)',
        visc: is016Opt ? '0W-20 (0W-16 겸용)' : '0W-20',
        special: is016Opt ? 'SPECIAL' : '', specialLabel: is016Opt ? '초저점도 0W-20/0W-16' : '',
        shopMatch: 'ok', stockAlert: '',
        note: '하이브리드 엔진은 잦은 시동 ON/OFF와 저온 주행이 많아 0W-20 저점도(API SP·GF-6A) 오일이 필수입니다. 5W-30·10W-30·디젤 오일은 연비 저하 및 점도 미매칭입니다.',
        recIds: ['kixx-hybrid-0w20', 'kixx-gx7-0w20', 'castrol-edge-0w20'],
        checkOil: function(oid){
          var cap = OIL_CAPS[oid];
          if(cap && cap.hyb && cap.visc.indexOf('0W-20')>=0) return { status:'match', badge:'0W-20 규격 일치', reason:'' };
          return { status:'mismatch', badge:'0W-20 하이브리드 미매칭', reason:'하이브리드 0W-20 전용 차량입니다. 5W-30·10W-30·디젤 오일은 미매칭입니다.' };
        }
      };
    }

    /* 2-K. 국산 일반 디젤 (DPF 장착 유로5/6 vs 2007년 이전 구형) */
    if (fu === 'd') {
      var oldDsl = (yMax > 0 && yMax <= 2006);
      return {
        spec: oldDsl ? 'API CI-4 / ACEA B4 (C3 호환)' : 'ACEA C2/C3 (DPF 전용)',
        visc: '5W-30',
        special: '', specialLabel: '',
        shopMatch: 'ok', stockAlert: '',
        note: oldDsl
          ? '구형 디젤 차량입니다. 디젤용 5W-30(ACEA C2/C3 호환) 오일을 사용하세요.'
          : 'DPF 장착 국산 디젤은 저회분 ACEA C2/C3 5W-30 규격이 필수입니다. 가솔린·LPG 오일 주입 시 DPF 막힘 원인이 됩니다.',
        recIds: ['agip-p1-c23', 'kixx-d1-5w30', 'ao-classic-diesel', 'castrol-gtx-5w30', 'castrol-edge-5w30', 'castrol-edge-0w30', 'voltronic-5w30'],
        checkOil: function(oid){
          var cap = OIL_CAPS[oid];
          if(cap && cap.dsl && (cap.c2 || cap.c3)) return { status:'match', badge:'디젤 C2/C3 일치', reason:'' };
          if(oid === 'castrol-edge-0w20') return { status:'mismatch', badge:'점도 미매칭(0W-20)', reason:'이 디젤 연식은 5W-30 C2/C3 규격입니다. 0W-20 C5는 점도가 너무 낮습니다.' };
          return { status:'mismatch', badge:'디젤 C2/C3 미매칭', reason:'디젤 차량입니다. 가솔린·LPG·A3/B4 오일은 DPF(C2/C3) 미충족입니다.' };
        }
      };
    }

    /* 2-L. 국산 LPG (LPi / LPe) */
    if (fu === 'l') {
      var modernLpi = (yMin >= 2019 || /GN7|K8|GL3|DN8|DL3|CN7|NQ5|NX4|QM6|스타리아|포터|봉고/.test(n));
      return {
        spec: modernLpi ? 'API SP/SQ · ILSAC GF-6 (LPG/LPi)' : 'API SP/SQ (LPG 전용 · 저회분)',
        visc: modernLpi ? '5W-30 / 10W-30 (또는 0W-20)' : '10W-30 / 5W-30',
        special: '', specialLabel: '',
        shopMatch: 'ok', stockAlert: '',
        note: modernLpi
          ? '최신 LPi/LPe 엔진은 LPG 전용 10W-30 또는 API SP/SQ 5W-30 합성유를 권장합니다. 디젤 전용 오일은 미매칭입니다.'
          : 'LPG 차량은 연소실 고온 보호를 위해 KiXX LPG SQ 10W-30 또는 API SP 5W-30을 사용하세요.',
        recIds: modernLpi ? ['agip-p1-5w30', 'kixx-gx7-5w30', 'kixx-gx7-0w20', 'kixx-lpg-10w30', 'ao-classic-gas'] : ['agip-p1-5w30', 'kixx-gx7-5w30', 'kixx-lpg-10w30', 'ao-classic-gas'],
        checkOil: function(oid){
          var cap = OIL_CAPS[oid];
          if(cap && cap.lpg) return { status:'match', badge:'LPG 규격 일치', reason:'' };
          if(cap && cap.api && cap.gas && !cap.dsl && (cap.visc.indexOf('5W-30')>=0 || (modernLpi && cap.visc.indexOf('0W-20')>=0))) {
            return { status:'match', badge:'API SP/SQ 호환', reason:'' };
          }
          return { status:'mismatch', badge:'LPG 규격 미매칭', reason:'LPG 차량입니다. 디젤 전용·유럽 C3 전용 오일은 미매칭입니다.' };
        }
      };
    }

    /* 2-M. 제네시스·현대·기아 2.5T / 3.5T 고출력 터보 가솔린 (0W-30 / 5W-30 API SP · C2/C3) */
    if (/^(현대|기아|제네시스)$/.test(m) && fu === 'g' && (/2\.5.*터보|3\.5.*터보|2\.5T|3\.5T|G80.*RG3|GV70.*2\.5|GV70.*3\.5|GV80.*2\.5|GV80.*3\.5|G90.*RS4|쏘렌토.*MQ4.*2\.5|싼타페.*MX5.*2\.5|쏘나타.*N라인|아반떼.*N|벨로스터.*N|코나.*N/.test(n))) {
      return {
        spec: 'API SP · ILSAC GF-6 (터보 0W-30/5W-30)',
        visc: '0W-30 / 5W-30',
        special: '', specialLabel: '',
        shopMatch: 'ok', stockAlert: '',
        note: '고출력 직분사 터보(2.5T·3.5T·N) 엔진은 LSPI 방지 규격 API SP/SQ 0W-30 또는 5W-30을 권장합니다. 디젤 전용·LPG 10W-30·0W-20은 미매칭입니다.',
        recIds: ['agip-p1-5w30', 'kixx-gx7-5w30', 'castrol-edge-0w30', 'ao-classic-gas', 'castrol-gtx-5w30'],
        checkOil: function(oid){
          var cap = OIL_CAPS[oid];
          if(cap && cap.gas && (cap.visc.indexOf('0W-30')>=0 || cap.visc.indexOf('5W-30')>=0)) return { status:'match', badge:'규격 일치', reason:'' };
          return { status:'mismatch', badge:'터보 점도/규격 미매칭', reason:'고출력 터보 가솔린(0W-30/5W-30 API SP) 규격에 맞지 않습니다.' };
        }
      };
    }

    /* 2-N. 현대·기아 2020년~ 스마트스트림 자연흡기/1.6T 가솔린 (0W-20 API SP · GF-6) */
    var isSmartstream020 = (/^(현대|기아)$/.test(m) && fu === 'g' && (
      /GN7|CN7|DN8|DL3|GL3|NX4|NQ5|SX2|SG2|KA4|MQ4|MX5|LX3|캐스퍼|스타리아/.test(n) ||
      (yMin >= 2020 && !/포터|봉고|모하비/.test(n))
    ));
    if (isSmartstream020) {
      return {
        spec: 'API SP · ILSAC GF-6 (스마트스트림)',
        visc: '0W-20 (5W-30 보조 허용)',
        special: '', specialLabel: '',
        shopMatch: 'ok', stockAlert: '',
        note: '2020년 이후 스마트스트림 가솔린은 API SP·ILSAC GF-6 0W-20이 1순위 권장입니다 (5W-20/5W-30 API SP 보조 허용 · 디젤/LPG 오일 미매칭).',
        recIds: ['kixx-gx7-0w20', 'castrol-edge-0w20', 'kixx-hybrid-0w20', 'agip-p1-5w30', 'kixx-gx7-5w30', 'kixx-gx7-5w20', 'ao-classic-gas', 'agip-p1-c23'],
        checkOil: function(oid){
          var cap = OIL_CAPS[oid];
          if(cap && cap.api && cap.gas && cap.visc.indexOf('0W-20')>=0) return { status:'match', badge:'0W-20 1순위 일치', reason:'' };
          if(cap && cap.api && cap.gas && !cap.dsl && (cap.visc.indexOf('5W-20')>=0 || cap.visc.indexOf('5W-30')>=0)) {
            return { status:'allow', badge:'5W-30/20 보조 허용', reason:'API SP 규격은 호환되나 스마트스트림 1순위 권장 점도는 0W-20입니다.' };
          }
          if(cap && cap.gas && cap.dsl && cap.visc.indexOf('5W-30')>=0) {
            return { status:'allow', badge:'겸용 5W-30 보조', reason:'겸용 5W-30이나 스마트스트림 가솔린은 0W-20을 1순위 권장합니다.' };
          }
          return { status:'mismatch', badge:'가솔린 규격 미매칭', reason:'스마트스트림 가솔린(API SP 0W-20) 차량입니다. 디젤 전용·LPG 오일은 미매칭입니다.' };
        }
      };
    }

    /* 2-O. 국산 일반 가솔린 (API SP/SQ · ILSAC GF-6 · 5W-30 / 5W-20) */
    return {
      spec: 'API SP/SQ · ILSAC GF-6',
      visc: '5W-30 / 5W-20',
      special: '', specialLabel: '',
      shopMatch: 'ok', stockAlert: '',
      note: '국산 표준 가솔린 규격(API SP/SQ · ILSAC GF-6, 5W-30 또는 5W-20)입니다. 디젤 전용·LPG 10W-30 오일은 미매칭입니다.',
      recIds: ['agip-p1-5w30', 'kixx-gx7-5w30', 'kixx-gx7-5w20', 'ao-classic-gas', 'kixx-gx7-0w20'],
      checkOil: function(oid){
        var cap = OIL_CAPS[oid];
        if(cap && cap.gas && (cap.visc.indexOf('5W-30')>=0 || cap.visc.indexOf('5W-20')>=0)) return { status:'match', badge:'규격 일치', reason:'' };
        if(cap && cap.gas && (cap.visc.indexOf('0W-20')>=0 || cap.visc.indexOf('0W-30')>=0)) return { status:'allow', badge:'저점도 호환', reason:'저점도(0W-20/0W-30) 가솔린 호환 오일입니다. 표준 점도는 5W-30입니다.' };
        return { status:'mismatch', badge:'가솔린 규격 미매칭', reason:'가솔린 차량입니다. 디젤 전용·LPG 10W-30 오일은 규격 미매칭입니다.' };
      }
    };
  }

  /* 국산차 982대 순정 장착 타이어 규격 리졸버 (제조사·모델명·연식·차급 기반) */
  function resolveDomesticTires(c) {
    if (!c) return null;
    if (c.isImport && c.tires) {
      return { veh: c.tireType || 'sedan', sizes: c.tires, rearNote: c.rearNote || '' };
    }
    var n = (c.dn || c.n || '').replace(/\s+/g, '');
    var yr = c.yr || '';
    var yNum = 0;
    var ym = yr.match(/(20\d\d|19\d\d)/g);
    if (ym && ym.length) yNum = parseInt(ym[ym.length - 1], 10);

    function S(veh, arr, note) {
      return { veh: veh, sizes: arr, rearNote: note || '' };
    }
    function T(inch, size, trim) {
      return { inch: inch, size: size, trim: trim };
    }

    // 1. 경차
    if (/캐스퍼/.test(n)) return S('sedan', [T(15,'185/65R15','기본 15"'), T(17,'205/45R17','인스퍼레이션 17"')]);
    if (/모닝|레이|스파크|마티즈|아토스|비스토/.test(n)) {
      if (/레이/.test(n)) return S('sedan', [T(14,'165/60R14','기본 14"'), T(15,'175/50R15','고급 15"')]);
      if (/스파크/.test(n)) return S('sedan', [T(14,'165/65R14','기본 14"'), T(15,'185/55R15','LT·프리미어 15"'), T(16,'195/45R16','16" 옵션')]);
      if (/모닝/.test(n) && yNum >= 2017) return S('sedan', [T(14,'175/65R14','기본 14"'), T(15,'185/55R15','프레스티지 15"'), T(16,'195/45R16','시그니처 16"')]);
      return S('sedan', [T(14,'165/60R14','경차 14"'), T(15,'175/50R15','경차 15"'), T(13,'155/70R13','구형 13"')]);
    }
    if (/티코/.test(n)) return S('sedan', [T(13,'155/70R13','경차 13"')]);

    // 2. 상용 / 화물 / 밴
    if (/다마스|라보/.test(n)) return S('van', [T(13,'145/80R13','경상용 13" (6PR/8PR 확인)')], '화물용 하중지수 확인 필수');
    if (/포터|봉고|프론티어|리베로|그레이스|베스타|프레지오|이스타나/.test(n)) {
      return S('van', [T(15,'195/70R15','전륜 15" (195/70R15C)'), T(15,'195/80R15','밴/승합 15"'), T(13,'145/80R13','후륜 복륜 13"')], '1톤 트럭 전륜 195/70R15C · 후륜 복륜 145R13/5.00R12 확인');
    }
    if (/스타리아/.test(n)) return S('suv', [T(17,'215/65R17','투어러·카고 17"'), T(18,'235/55R18','라운지 18"')]);
    if (/스타렉스/.test(n)) return S('suv', [T(16,'215/70R16','기본 16"'), T(17,'215/65R17','어반 17"')]);
    if (/카니발/.test(n)) {
      if (/KA4|4세대/.test(n) || yNum >= 2020) return S('suv', [T(18,'235/60R18','프레스티지 18"'), T(19,'235/55R19','노블레스·시그니처 19"')]);
      return S('suv', [T(17,'235/65R17','기본 17"'), T(18,'235/60R18','프레스티지 18"'), T(19,'235/55R19','노블레스 19"')]);
    }
    if (/코란도투리스모|로디우스/.test(n)) return S('suv', [T(16,'225/65R16','기본 16"'), T(17,'235/60R17','고급 17"')]);

    // 3. 제네시스
    if (/GV80/.test(n)) return S('suv', [T(19,'265/55R19','기본 19"'), T(20,'265/50R20','20" 옵션'), T(22,'265/40R22','22" 최상위')]);
    if (/GV70/.test(n)) return S('suv', [T(18,'235/60R18','기본 18"'), T(19,'235/55R19','19" 옵션'), T(21,'255/40R21','21" 스포츠')]);
    if (/G90|RS4|EQ900/.test(n)) {
      if (/RS4/.test(n) || yNum >= 2022) return S('sedan', [T(19,'245/45R19','기본 19" 전륜'), T(20,'245/45R20','20" 전륜')], '후륜 이종(275/40R19·275/40R20) 확인');
      return S('sedan', [T(18,'245/50R18','기본 18"'), T(19,'245/45R19','19" 전륜')], '19인치 후륜 275/40R19 확인');
    }
    if (/G80|RG3|제네시스.*DH|제네시스.*3\.3|제네시스.*3\.8|제네시스.*2\.5|제네시스.*3\.5/.test(n) && !/쿠페/.test(n)) {
      if (/RG3/.test(n) || yNum >= 2020) return S('sedan', [T(18,'245/50R18','기본 18"'), T(19,'245/45R19','19" 전륜'), T(20,'245/40R20','20" 전륜')], '19·20인치 후륜 275/40R19·275/35R20 확인');
      return S('sedan', [T(18,'245/45R18','18" 기본'), T(19,'245/40R19','19" 전륜')], '19인치 후륜 275/35R19 확인');
    }
    if (/G70|스팅어/.test(n)) return S('sedan', [T(18,'225/45R18','18" 기본'), T(19,'225/40R19','19" 전륜')], '19인치 후륜 255/35R19 확인');
    if (/제네시스쿠페/.test(n)) return S('sedan', [T(18,'225/45R18','18" 전륜'), T(19,'225/40R19','19" 전륜')], '후륜 245/45R18·245/40R19 확인');
    if (/제네시스/.test(n)) return S('sedan', [T(17,'225/55R17','BH 17"'), T(18,'235/50R18','BH 18"'), T(18,'245/45R18','DH 18"')]);

    // 4. 대형 세단
    if (/그랜저.*GN7|그랜져.*GN7/.test(n) || (/그랜저|그랜져/.test(n) && yNum >= 2023)) {
      return S('sedan', [T(18,'245/45R18','프리미엄 18"'), T(19,'245/45R19','익스클루시브 19"'), T(20,'245/40R20','캘리그래피 20"')]);
    }
    if (/그랜저.*IG|그랜져.*IG/.test(n) || (/그랜저|그랜져/.test(n) && yNum >= 2017)) {
      return S('sedan', [T(17,'225/55R17','프리미엄 17"'), T(18,'245/45R18','익스클루시브 18"'), T(19,'245/40R19','캘리그래피 19"')]);
    }
    if (/그랜저|그랜져|아슬란/.test(n)) {
      return S('sedan', [T(17,'225/55R17','HG·TG 17"'), T(18,'245/45R18','HG·아슬란 18"'), T(19,'245/40R19','HG 19"')]);
    }
    if (/K8|GL3/.test(n)) return S('sedan', [T(17,'225/55R17','노블레스 라이트 17"'), T(18,'245/45R18','노블레스 18"'), T(19,'245/40R19','시그니처 19"')]);
    if (/K7/.test(n)) return S('sedan', [T(17,'225/55R17','기본 17"'), T(18,'245/45R18','노블레스 18"'), T(19,'245/40R19','리미티드 19"')]);
    if (/K9/.test(n)) return S('sedan', [T(18,'245/50R18','기본 18"'), T(19,'245/45R19','19" 전륜')], '19인치 후륜 275/40R19 확인');
    if (/에쿠스|체어맨|베리타스|스테이츠맨|오피러스|엔터프라이즈|다이너스티/.test(n)) {
      return S('sedan', [T(17,'235/55R17','기본 17"'), T(18,'245/50R18','고급 18"'), T(19,'245/45R19','19" 옵션')]);
    }
    if (/임팔라|알페온|SM7/.test(n)) return S('sedan', [T(17,'225/55R17','기본 17"'), T(18,'235/50R18','18" 주력'), T(19,'245/45R19','임팔라 19"')]);

    // 5. 대형·중형 SUV
    if (/팰리세이드|텔루라이드/.test(n)) return S('suv', [T(18,'245/60R18','익스클루시브 18"'), T(20,'245/50R20','프레스티지·캘리 20"')]);
    if (/싼타페/.test(n)) {
      if (/MX5|5세대/.test(n) || yNum >= 2023) return S('suv', [T(18,'235/60R18','익스클루시브 18"'), T(20,'255/45R20','프레스티지 20"'), T(21,'245/45R21','캘리그래피 21"')]);
      if (/TM/.test(n) || yNum >= 2018) return S('suv', [T(18,'235/60R18','기본 18"'), T(19,'235/55R19','프레스티지 19"'), T(20,'255/45R20','캘리그래피 20"')]);
      return S('suv', [T(18,'235/60R18','DM·CM 18"'), T(19,'235/55R19','DM 19"'), T(17,'235/65R17','구형 17"')]);
    }
    if (/쏘렌토/.test(n)) {
      if (/MQ4|4세대/.test(n) || yNum >= 2020) return S('suv', [T(18,'235/60R18','프레스티지 18"'), T(19,'235/55R19','노블레스 19"'), T(20,'255/45R20','시그니처 20"')]);
      return S('suv', [T(18,'235/60R18','UM·R 18"'), T(19,'235/55R19','UM 19"'), T(17,'235/65R17','기본 17"')]);
    }
    if (/맥스크루즈|베라크루즈/.test(n)) return S('suv', [T(18,'245/60R18','18" 기본'), T(19,'235/55R19','19" 옵션')]);
    if (/모하비/.test(n)) return S('suv', [T(18,'265/60R18','기본 18"'), T(20,'265/50R20','마스터즈 20"')]);
    if (/렉스턴|무쏘/.test(n)) return S('suv', [T(18,'255/60R18','기본 18"'), T(20,'255/50R20','더블랙·노블레스 20"'), T(16,'235/70R16','구형 16"')]);
    if (/토레스|액티언|엑티언/.test(n)) return S('suv', [T(18,'235/55R18','T5 18"'), T(20,'245/45R20','T7·신형액티언 20"')]);
    if (/그랑콜레오스|그랑/.test(n)) return S('suv', [T(19,'235/50R19','테크노 19"'), T(20,'245/45R20','아이코닉·에스프리 20"')]);
    if (/QM6|QM5/.test(n)) return S('suv', [T(17,'225/65R17','기본 17"'), T(18,'225/60R18','RE 18"'), T(19,'225/55R19','프리미에르 19"')]);
    if (/트래버스/.test(n)) return S('suv', [T(20,'255/55R20','트래버스 20"')]);
    if (/이쿼녹스|캡티바|윈스톰|올란도/.test(n)) return S('suv', [T(17,'225/65R17','17" 기본'), T(18,'235/55R18','18" 주력'), T(19,'235/50R19','이쿼녹스 RS 19"')]);
    if (/콜로라도|카이런|테라칸|갤로퍼/.test(n)) return S('suv', [T(17,'245/65R17','17" SUV/픽업'), T(16,'255/65R16','16" 구형')]);

    // 6. 준중형·소형 SUV
    if (/투싼|스포티지/.test(n)) {
      if (/NX4|NQ5/.test(n) || yNum >= 2021) return S('suv', [T(17,'235/65R17','모던·트렌디 17"'), T(18,'235/60R18','프레스티지 18"'), T(19,'235/55R19','인스퍼레이션·시그니처 19"')]);
      return S('suv', [T(17,'225/60R17','TL·QL 17"'), T(18,'225/55R18','TL·QL 18"'), T(19,'245/45R19','TL·QL 19"')]);
    }
    if (/코나|셀토스|티볼리|코란도/.test(n)) {
      if (/코란도.*C300/.test(n) || (/코란도/.test(n) && yNum >= 2019)) return S('suv', [T(17,'225/60R17','기본 17"'), T(18,'235/55R18','중급 18"'), T(19,'235/50R19','최상위 19"')]);
      return S('suv', [T(16,'205/60R16','기본 16"'), T(17,'215/55R17','주력 17"'), T(18,'235/45R18','상위 18"'), T(18,'215/50R18','티볼리 18"')]);
    }
    if (/XM3|아르카나/.test(n)) return S('suv', [T(17,'215/60R17','LE 17"'), T(18,'215/55R18','RE·인스파이어 18"')]);
    if (/트레일블레이저|트랙스/.test(n)) return S('suv', [T(17,'225/60R17','LS·LT 17"'), T(18,'225/55R18','ACTIV·RS 18"'), T(19,'245/45R19','RS 19"')]);
    if (/니로/.test(n)) return S('sedan', [T(16,'205/60R16','16" 연비형'), T(18,'225/45R18','18" 시그니처')]);
    if (/베뉴|스토닉|QM3|쏘울/.test(n)) return S('sedan', [T(15,'185/65R15','기본 15"'), T(17,'205/55R17','주력 17"'), T(18,'235/45R18','쏘울 18"')]);
    if (/카렌스|트라제|카스타|레조/.test(n)) return S('sedan', [T(16,'205/55R16','16" 기본'), T(17,'225/45R17','17" 옵션')]);

    // 7. 중형 세단
    if (/쏘나타|소나타|K5/.test(n)) {
      if (/DN8|DL3|디엣지/.test(n) || yNum >= 2019) return S('sedan', [T(17,'215/55R17','프리미엄·트렌디 17"'), T(18,'235/45R18','익스클루시브·노블레스 18"'), T(19,'245/40R19','N라인·시그니처 19"')]);
      return S('sedan', [T(16,'205/65R16','기본 16"'), T(17,'215/55R17','주력 17"'), T(18,'235/45R18','상위 18"')]);
    }
    if (/SM6/.test(n)) return S('sedan', [T(17,'225/55R17','SE·LE 17"'), T(18,'245/45R18','RE 18"'), T(19,'245/40R19','프리미에르 19"')]);
    if (/말리부/.test(n)) return S('sedan', [T(17,'225/55R17','LS·LT 17"'), T(18,'245/45R18','LTZ 18"'), T(19,'245/40R19','프리미어 19"')]);
    if (/SM5|i40|로체|옵티마|토스카|매그너스|마르샤|레간자|크레도스|프린스|브로엄|포텐샤|아카디아/.test(n)) {
      return S('sedan', [T(16,'205/60R16','기본 16"'), T(17,'215/55R17','중형 17"'), T(17,'215/50R17','SM5 17"')]);
    }

    // 8. 준중형·소형 세단
    if (/아반떼|K3|i30|벨로스터|아이오닉/.test(n)) {
      if (/CN7/.test(n) || yNum >= 2020) return S('sedan', [T(16,'205/55R16','스마트·모던 16"'), T(17,'225/45R17','인스퍼레이션 17"'), T(18,'235/40R18','N라인 18"')]);
      return S('sedan', [T(15,'195/65R15','기본 15"'), T(16,'205/55R16','주력 16"'), T(17,'215/45R17','고급 17"')]);
    }
    if (/크루즈|SM3|라세티|포르테|쎄라토|스팩트라|세피아|누비라|엘란트라|티뷰론/.test(n)) {
      return S('sedan', [T(16,'205/55R16','기본 16"'), T(17,'215/50R17','고급 17"'), T(15,'195/65R15','구형 15"')]);
    }
    if (/엑센트|프라이드|리오|베르나|아베오|클릭|젠트라|칼로스|라노스|아벨라|슈마|르망|엑셀|에스페로|씨에로|넥시아|라비타/.test(n)) {
      return S('sedan', [T(14,'175/65R14','기본 14"'), T(15,'185/65R15','소형 15"'), T(16,'195/50R16','상위 16"')]);
    }

    // 9. 차급(c.t) 기반 안전 폴백
    if (c.t === '경차') return S('sedan', [T(14,'165/60R14','경차 14"'), T(15,'175/50R15','경차 15"')]);
    if (c.t === '소형') return S('sedan', [T(16,'205/55R16','소형·준중형 16"'), T(17,'215/45R17','소형·준중형 17"')]);
    if (c.t === '대형') return S('sedan', [T(18,'245/45R18','대형 18"'), T(19,'245/40R19','대형 19"')]);
    return S('sedan', [T(17,'215/55R17','중형 17"'), T(18,'235/45R18','중형 18"')]);
  }
  DATA.OIL_CAPS = OIL_CAPS;
  DATA.resolveOilSpec = resolveOilSpec;
  DATA.resolveDomesticTires = resolveDomesticTires;
  window.EO_EXT = DATA;
})();
