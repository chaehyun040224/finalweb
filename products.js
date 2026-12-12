// ===== 펫블리 상품 데이터 =====
// pet: dog(강아지) / cat(고양이) / both(공용). 상품 사진은 상품id.jpg
const PRODUCTS = [
 {
  "id": "b1",
  "pet": "dog",
  "cat": "사료",
  "name": "그레인프리 강아지 사료 6kg",
  "price": 54000,
  "rating": 4.9,
  "reviews": 1204,
  "orig": 65900,
  "sub": true
 },
 {
  "id": "r1",
  "pet": "dog",
  "cat": "사료",
  "name": "시니어 소형견 사료 2kg",
  "price": 32000,
  "rating": 4.8,
  "reviews": 512,
  "orig": 35600,
  "sub": true
 },
 {
  "id": "d1",
  "pet": "dog",
  "cat": "사료",
  "name": "퍼피 성장기 사료 3kg",
  "price": 36000,
  "rating": 4.8,
  "reviews": 388,
  "orig": 40900,
  "sub": true
 },
 {
  "id": "r2",
  "pet": "dog",
  "cat": "간식",
  "name": "관절 영양 간식",
  "price": 15900,
  "rating": 4.7,
  "reviews": 298,
  "orig": 18700
 },
 {
  "id": "d2",
  "pet": "dog",
  "cat": "간식",
  "name": "수제 오리목뼈 간식 200g",
  "price": 9900,
  "rating": 4.8,
  "reviews": 640,
  "orig": 13200
 },
 {
  "id": "g1",
  "pet": "both",
  "cat": "간식",
  "name": "댕냥이 생일 케이크 (닭가슴살)",
  "price": 12900,
  "rating": 4.9,
  "reviews": 156,
  "orig": 15400,
  "gift": true
 },
 {
  "id": "d3",
  "pet": "dog",
  "cat": "영양제",
  "name": "관절 튼튼 글루코사민 60정",
  "price": 28000,
  "rating": 4.7,
  "reviews": 211
 },
 {
  "id": "d4",
  "pet": "dog",
  "cat": "영양제",
  "name": "피부·모질 오메가3 60캡슐",
  "price": 24000,
  "rating": 4.6,
  "reviews": 174,
  "orig": 28600
 },
 {
  "id": "d5",
  "pet": "dog",
  "cat": "리드줄·하네스",
  "name": "쿠션 하네스 & 리드줄 세트",
  "price": 32000,
  "rating": 4.8,
  "reviews": 433
 },
 {
  "id": "d6",
  "pet": "dog",
  "cat": "리드줄·하네스",
  "name": "자동 리드줄 5m",
  "price": 27000,
  "rating": 4.6,
  "reviews": 190,
  "orig": 30000
 },
 {
  "id": "n3",
  "pet": "dog",
  "cat": "리드줄·하네스",
  "name": "나눔 에디션 에코 산책 가방",
  "price": 18000,
  "rating": 4.8,
  "reviews": 77,
  "orig": 21400,
  "nanum": true
 },
 {
  "id": "c1",
  "pet": "dog",
  "cat": "의류",
  "name": "몽글 눈사람 패딩 조끼",
  "price": 38000,
  "rating": 4.9,
  "reviews": 64,
  "orig": 47500,
  "limited": [
   23,
   100
  ]
 },
 {
  "id": "d7",
  "pet": "dog",
  "cat": "의류",
  "name": "니트 터틀넥 스웨터",
  "price": 22000,
  "rating": 4.7,
  "reviews": 318,
  "orig": 25900
 },
 {
  "id": "g2",
  "pet": "dog",
  "cat": "의류",
  "name": "파티 고깔모자 & 스카프 세트",
  "price": 9800,
  "rating": 4.8,
  "reviews": 92,
  "gift": true
 },
 {
  "id": "g3",
  "pet": "dog",
  "cat": "장난감",
  "name": "생일 노즈워크 플레이북",
  "price": 24000,
  "rating": 4.9,
  "reviews": 141,
  "orig": 26700,
  "gift": true
 },
 {
  "id": "n1",
  "pet": "dog",
  "cat": "장난감",
  "name": "나눔 에디션 노즈워크 매트",
  "price": 22000,
  "rating": 4.8,
  "reviews": 103,
  "orig": 29300,
  "nanum": true
 },
 {
  "id": "d8",
  "pet": "dog",
  "cat": "장난감",
  "name": "삑삑이 라텍스 공 3종",
  "price": 8900,
  "rating": 4.5,
  "reviews": 522,
  "orig": 10900
 },
 {
  "id": "b3",
  "pet": "dog",
  "cat": "위생용품",
  "name": "대형 배변패드 100매",
  "price": 19800,
  "rating": 4.8,
  "reviews": 875,
  "orig": 22500,
  "sub": true
 },
 {
  "id": "r3",
  "pet": "dog",
  "cat": "위생용품",
  "name": "저자극 배변패드 100매",
  "price": 18500,
  "rating": 4.7,
  "reviews": 402,
  "orig": 22600,
  "sub": true
 },
 {
  "id": "d9",
  "pet": "dog",
  "cat": "위생용품",
  "name": "저자극 약산성 샴푸 300ml",
  "price": 16000,
  "rating": 4.7,
  "reviews": 266,
  "orig": 20000
 },
 {
  "id": "r4",
  "pet": "dog",
  "cat": "하우스·리빙",
  "name": "노령견 메모리폼 방석",
  "price": 39000,
  "rating": 4.8,
  "reviews": 207,
  "orig": 48800
 },
 {
  "id": "e1",
  "pet": "cat",
  "cat": "사료",
  "name": "인도어 캣 사료 2kg",
  "price": 29000,
  "rating": 4.8,
  "reviews": 455,
  "orig": 38700,
  "sub": true
 },
 {
  "id": "e2",
  "pet": "cat",
  "cat": "사료",
  "name": "키튼 성장기 사료 1.5kg",
  "price": 26000,
  "rating": 4.8,
  "reviews": 231,
  "sub": true
 },
 {
  "id": "b4",
  "pet": "cat",
  "cat": "간식",
  "name": "츄르 참치맛 20개입",
  "price": 11500,
  "rating": 4.9,
  "reviews": 742,
  "orig": 15300
 },
 {
  "id": "e3",
  "pet": "cat",
  "cat": "간식",
  "name": "동결건조 닭가슴살 100g",
  "price": 13000,
  "rating": 4.8,
  "reviews": 318,
  "orig": 15500
 },
 {
  "id": "n2",
  "pet": "both",
  "cat": "간식",
  "name": "나눔 에디션 유기농 간식 3종",
  "price": 15000,
  "rating": 4.8,
  "reviews": 88,
  "nanum": true
 },
 {
  "id": "e4",
  "pet": "cat",
  "cat": "영양제",
  "name": "헤어볼 케어 영양제",
  "price": 21000,
  "rating": 4.6,
  "reviews": 140
 },
 {
  "id": "e5",
  "pet": "cat",
  "cat": "영양제",
  "name": "요로 건강 영양제",
  "price": 25000,
  "rating": 4.7,
  "reviews": 126,
  "orig": 27800
 },
 {
  "id": "b2",
  "pet": "cat",
  "cat": "모래·화장실",
  "name": "벤토나이트 고양이 모래 10L",
  "price": 12900,
  "rating": 4.8,
  "reviews": 986,
  "orig": 16100,
  "sub": true
 },
 {
  "id": "e6",
  "pet": "cat",
  "cat": "모래·화장실",
  "name": "두부 모래 7L",
  "price": 14900,
  "rating": 4.7,
  "reviews": 512,
  "orig": 17500,
  "sub": true
 },
 {
  "id": "e7",
  "pet": "cat",
  "cat": "모래·화장실",
  "name": "후드형 고양이 화장실",
  "price": 39000,
  "rating": 4.6,
  "reviews": 98,
  "orig": 47600
 },
 {
  "id": "b5",
  "pet": "cat",
  "cat": "스크래쳐·캣타워",
  "name": "원목 스크래쳐 캣타워",
  "price": 89000,
  "rating": 4.7,
  "reviews": 431
 },
 {
  "id": "e8",
  "pet": "cat",
  "cat": "스크래쳐·캣타워",
  "name": "골판지 웨이브 스크래쳐",
  "price": 9900,
  "rating": 4.8,
  "reviews": 604,
  "orig": 12400
 },
 {
  "id": "e9",
  "pet": "cat",
  "cat": "장난감",
  "name": "깃털 낚싯대 3종",
  "price": 7900,
  "rating": 4.7,
  "reviews": 377,
  "orig": 9000
 },
 {
  "id": "e10",
  "pet": "cat",
  "cat": "장난감",
  "name": "캣닢 생선 쿠션 인형",
  "price": 8500,
  "rating": 4.8,
  "reviews": 289
 },
 {
  "id": "e11",
  "pet": "cat",
  "cat": "하우스·리빙",
  "name": "펠트 숨숨집",
  "price": 32000,
  "rating": 4.8,
  "reviews": 167,
  "orig": 35600
 },
 {
  "id": "c2",
  "pet": "both",
  "cat": "하우스·리빙",
  "name": "몽글 겨울 담요 (S/M)",
  "price": 29000,
  "rating": 4.9,
  "reviews": 41,
  "orig": 33000,
  "limited": [
   8,
   100
  ]
 },
 {
  "id": "c3",
  "pet": "both",
  "cat": "하우스·리빙",
  "name": "몽글 일러스트 식기 세트",
  "price": 19500,
  "rating": 4.8,
  "reviews": 37,
  "orig": 26000,
  "limited": [
   41,
   100
  ]
 }
];

// ===== 기본 리뷰 =====
const REVIEWS = [
 {
  "id": "b1",
  "user": "김지은",
  "pet": "강아지",
  "breed": "포메라니안",
  "age": 3,
  "weight": 2.8,
  "stars": 5,
  "text": "기호성이 좋아서 그릇을 싹 비워요! 눈물 자국도 줄었어요.",
  "img": "review1.jpg",
  "date": "2026. 12. 11."
 },
 {
  "id": "b2",
  "user": "박서준",
  "pet": "고양이",
  "breed": "코리안숏헤어",
  "age": 1,
  "weight": 4.1,
  "stars": 5,
  "text": "먼지가 적고 응고력이 좋아요. 냄새도 거의 안 나요.",
  "img": "review2.jpg",
  "date": "2026. 12. 10."
 },
 {
  "id": "r2",
  "user": "이하늘",
  "pet": "강아지",
  "breed": "푸들",
  "age": 10,
  "weight": 4.5,
  "stars": 4,
  "text": "노견인데 관절 간식을 정말 잘 먹어요. 계단을 덜 힘들어해요.",
  "img": "review3.jpg",
  "date": "2026. 12. 9."
 },
 {
  "id": "b5",
  "user": "최민지",
  "pet": "고양이",
  "breed": "러시안블루",
  "age": 5,
  "weight": 5.2,
  "stars": 5,
  "text": "튼튼하고 흔들림이 없어요. 맨 위 칸이 최애 자리예요.",
  "img": "review4.jpg",
  "date": "2026. 12. 8."
 },
 {
  "id": "b3",
  "user": "정우성",
  "pet": "강아지",
  "breed": "비숑",
  "age": 2,
  "weight": 5.0,
  "stars": 5,
  "text": "정기배송으로 받으니 떨어질 걱정이 없어요. 흡수력 최고!",
  "img": "review5.jpg",
  "date": "2026. 12. 7."
 },
 {
  "id": "d5",
  "user": "한여름",
  "pet": "강아지",
  "breed": "포메라니안",
  "age": 3,
  "weight": 2.8,
  "stars": 5,
  "text": "쿠션이 있어서 목이 편해 보여요. 사이즈도 딱 맞아요.",
  "img": null,
  "date": "2026. 12. 6."
 },
 {
  "id": "b4",
  "user": "윤다온",
  "pet": "고양이",
  "breed": "코리안숏헤어",
  "age": 1,
  "weight": 4.1,
  "stars": 5,
  "text": "츄르 소리만 나도 달려와요. 약 먹일 때도 최고예요.",
  "img": "review6.jpg",
  "date": "2026. 12. 5."
 },
 {
  "id": "b2",
  "user": "강보람",
  "pet": "고양이",
  "breed": "러시안블루",
  "age": 5,
  "weight": 5.2,
  "stars": 5,
  "text": "모래 먼지가 적어서 좋아요. 우리 집 냥이가 봉지에 얼굴을 비비며 좋아해요.",
  "img": "review7.jpg",
  "date": "2026. 12. 4."
 },
 {
  "id": "c1",
  "user": "서지후",
  "pet": "강아지",
  "breed": "말티즈",
  "age": 8,
  "weight": 3.2,
  "stars": 5,
  "text": "한정판이라 서둘러 샀는데 너무 귀여워요. 따뜻해 보여요.",
  "img": null,
  "date": "2026. 12. 3."
 },
 {
  "id": "r4",
  "user": "문채원",
  "pet": "강아지",
  "breed": "말티즈",
  "age": 8,
  "weight": 3.2,
  "stars": 5,
  "text": "노견이라 관절이 걱정이었는데 방석에서만 자요.",
  "img": null,
  "date": "2026. 12. 2."
 },
 {
  "id": "e8",
  "user": "임도윤",
  "pet": "고양이",
  "breed": "러시안블루",
  "age": 5,
  "weight": 5.2,
  "stars": 4,
  "text": "가격 대비 너무 좋아요. 소파 대신 여기서 긁어요.",
  "img": null,
  "date": "2026. 12. 1."
 },
 {
  "id": "d1",
  "user": "배수아",
  "pet": "강아지",
  "breed": "비숑",
  "age": 1,
  "weight": 3.0,
  "stars": 5,
  "text": "퍼피 때부터 먹이고 있어요. 변 상태가 좋아요.",
  "img": null,
  "date": "2026. 12. 1."
 },
 {
  "id": "e1",
  "user": "김지은",
  "pet": "고양이",
  "breed": "페르시안",
  "age": 4,
  "weight": 4.0,
  "stars": 4,
  "text": "털 빠짐이 줄어든 느낌이에요. 알갱이 크기가 적당해요.",
  "img": null,
  "date": "2026. 12. 1."
 }
];

// ===== 상품 도우미 함수 =====
function findProduct(id) { return PRODUCTS.find(p => p.id === id); }

// 별점 ★★★★☆
function stars(n) { return '★'.repeat(Math.round(n)) + '☆'.repeat(5 - Math.round(n)); }

// 이름 가리기: 오채현 → 오*현
function maskName(name) {
  if (!name || name.length <= 1) return name || '';
  if (name.length === 2) return name[0] + '*';
  return name[0] + '*'.repeat(name.length - 2) + name[name.length - 1];
}

// 할인율 (원래 가격이 있을 때)
function offRate(p) { return p.orig ? Math.round((1 - p.price / p.orig) * 100) : 0; }

// 오늘 도착 날짜: "12.12(토)"  (오늘배송)
function tomorrowText() {
  const d = new Date();
  return (d.getMonth() + 1) + '.' + d.getDate() + '(' + '일월화수목금토'[d.getDay()] + ')';
}

// 상품 카드 HTML (바잇미 스타일)
function productCard(p, opt) {
  opt = opt || {};
  const wished = Store.get('petbly_wish', []).includes(p.id);
  const off = offRate(p);
  const rank = opt.rank ? `<span class="rank">${opt.rank}</span>` : '';
  const give = p.nanum ? `<p class="give">🐾 ${won(Math.floor(p.price * NANUM_RATE))} 기부</p>` : '';
  const stock = (opt.stock && p.limited)
    ? `<div class="stock"><div class="stock-bar"><i style="width:${p.limited[0] / p.limited[1] * 100}%"></i></div><span>남은 수량 <b>${p.limited[0]}</b> / ${p.limited[1]}개</span></div>` : '';
  const btn = opt.subBtn
    ? `<button class="cart-btn sub-btn" type="button" data-pick="${p.id}">정기배송 신청</button>`
    : `<button class="cart-btn on-img" type="button" aria-label="장바구니 담기" title="장바구니 담기">🛒</button>`;
  return `
    <div class="product" data-id="${p.id}">
      <div class="thumb">
        <a href="detail.html?id=${p.id}">${rank}<div class="img-box"><img src="${p.id}.jpg" alt="${p.name}" onerror="this.remove()">상품 이미지</div></a>
        ${opt.subBtn ? '' : btn}
      </div>
      <div class="pinfo">
        <a class="name" href="detail.html?id=${p.id}">${p.name}</a>
        <button class="wish ${wished ? 'on' : ''}" type="button" aria-label="찜하기">${wished ? '♥' : '♡'}</button>
      </div>
      <div class="tags">
        <span class="tag today">오늘배송</span>${p.sub ? '<span class="tag sub">정기배송</span>' : ''}${p.limited ? '<span class="tag dark">한정판</span>' : ''}${p.nanum ? '<span class="tag gold">나눔</span>' : ''}${p.gift ? '<span class="tag pink">생일선물</span>' : ''}
      </div>
      <p class="price">${off ? `<span class="off">${off}%</span>` : ''}${won(p.price)}${off ? `<del>${won(p.orig)}</del>` : ''}</p>
      <p class="ship">${tomorrowText()} 도착 <span class="dot">·</span> <b>★ ${p.rating}</b> <span class="dot">·</span> 리뷰 ${p.reviews.toLocaleString('ko-KR')}</p>
      ${give}${stock}
      ${opt.subBtn ? btn : ''}
    </div>`;
}
const FREE_SHIP = 30000;

// 장바구니 담기 · 찜 버튼 연결 (화면에 있는 모든 상품 카드)
function bindCart(root) {
  (root || document).querySelectorAll('.product[data-id]').forEach(card => {
    if (card.dataset.bound) return;
    card.dataset.bound = '1';
    const p = findProduct(card.dataset.id);
    if (!p) return;
    const cart = card.querySelector('.cart-btn:not(.sub-btn)');
    if (cart) cart.addEventListener('click', () => addToCart({ id: p.id, name: p.name, price: p.price, nanum: p.nanum }));
    const wish = card.querySelector('.wish');
    if (wish) wish.addEventListener('click', () => {
      let list = Store.get('petbly_wish', []);
      const on = !list.includes(p.id);
      list = on ? list.concat(p.id) : list.filter(x => x !== p.id);
      Store.set('petbly_wish', list);
      document.querySelectorAll(`.product[data-id="${p.id}"] .wish`).forEach(w => { w.classList.toggle('on', on); w.textContent = on ? '♥' : '♡'; });
      showToast(on ? '찜 목록에 담았어요' : '찜을 취소했어요', on ? 'mypage.html#wish' : '', '찜 목록 보기');
    });
  });
}

// data-ids="b1,b2" 상자를 상품 카드로 채우기 (data-rank, data-stock 옵션)
function fillProducts(root) {
  (root || document).querySelectorAll('[data-ids]').forEach(box => {
    box.innerHTML = box.dataset.ids.split(',').map((id, i) => {
      const p = findProduct(id.trim());
      return p ? productCard(p, { rank: box.dataset.rank ? i + 1 : 0, stock: box.dataset.stock }) : '';
    }).join('');
  });
  bindCart(root);
}

// 저장된 리뷰 + 기본 리뷰
function allReviews() {
  return Store.get('petbly_reviews', []).concat(REVIEWS);
}

document.addEventListener('DOMContentLoaded', () => bindCart());

// ===== 상품 카드 디자인 (style.css가 예전 것이어도 카드가 똑같이 보이도록 여기서 넣어요) =====
(function () {
  const css = `
  .pinfo { margin-top: 12px; }
  .pinfo .name { min-height: 0; }
  .product .tags { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; }
  .product .tag { display: inline-block; font-size: 11px; font-weight: 700; line-height: 1; padding: 4px 6px; border-radius: 3px; border: none; }
  .product .tag.today { color: #fff; background: #e8833a; }
  .product .tag.sub { color: #fff; background: #8a7bc4; }
  .product .tag.dark { color: #fff; background: #333; }
  .product .tag.gold { color: #5a4300; background: #f5c542; }
  .product .tag.pink { color: #fff; background: #e88aa0; }
  .product .price { margin-top: 8px; font-size: 18px; font-weight: 800; }
  .product .price .off { color: #e5484d; margin-right: 6px; }
  .product .price del { font-size: 13px; font-weight: 400; color: #aaa; margin-left: 6px; }
  .product .ship { margin-top: 4px; font-size: 13px; color: #777; }
  .product .ship b { color: #e5484d; font-weight: 700; }
  .product .ship .dot { color: #ccc; margin: 0 2px; }
  .mypet-right .product .price del, .bday-items .product .price del { display: none; }
  .mypet-right .product .ship, .bday-items .product .ship { font-size: 12px; }`;
  const tag = document.createElement('style');
  tag.textContent = css;
  document.head.appendChild(tag);
})();
