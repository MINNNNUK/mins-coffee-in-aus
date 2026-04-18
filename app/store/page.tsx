const products = [
  {
    id: 1,
    emoji: "📖",
    tag: "가이드북",
    title: "호주 워홀 카페 취업 완전 가이드",
    desc: "비자 신청부터 카페 취업, 현지 적응까지 Min의 2년 경험을 담은 전자책",
    price: "29,000원",
    badge: "베스트셀러",
    badgeColor: "bg-amber-500",
  },
  {
    id: 2,
    emoji: "🎨",
    tag: "온라인 클래스",
    title: "라떼 아트 기초 클래스",
    desc: "하트, 로제타, 튤립까지 — 영상 강의 8개 + 피드백 1회 포함",
    price: "49,000원",
    badge: "신규",
    badgeColor: "bg-rose-500",
  },
  {
    id: 3,
    emoji: "💬",
    tag: "1:1 컨설팅",
    title: "호주 카페 취업 1:1 컨설팅",
    desc: "이력서 첨삭 + 면접 준비 + 현지 카페 소개까지 60분 화상 상담",
    price: "59,000원",
    badge: "인기",
    badgeColor: "bg-sky-500",
  },
];

export default function StorePage() {
  return (
    <main className="pt-16 min-h-screen bg-[#fdf8f3]">
      <section className="bg-white border-b border-gray-100 py-16 px-6 text-center">
        <p className="text-amber-600 text-xs font-bold tracking-widest mb-3">STORE</p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Min의 경험 스토어</h1>
        <p className="text-gray-500 text-base max-w-md mx-auto">
          직접 겪은 것들만 담았어요 — 가이드북, 클래스, 1:1 컨설팅
        </p>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-50 flex flex-col"
            >
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-10 flex items-center justify-center text-6xl">
                {p.emoji}
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-xs text-white font-bold px-2.5 py-0.5 rounded-full ${p.badgeColor}`}>
                    {p.badge}
                  </span>
                  <span className="text-xs text-gray-400">{p.tag}</span>
                </div>
                <h2 className="font-bold text-gray-900 text-base mb-2 leading-snug">{p.title}</h2>
                <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-5">{p.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-lg text-amber-800">{p.price}</span>
                  <button className="bg-gray-900 hover:bg-gray-700 text-white text-sm font-bold px-5 py-2 rounded-full transition-all hover:scale-105">
                    구매하기
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-10 text-white text-center">
          <div className="text-3xl mb-3">🤝</div>
          <h3 className="font-bold text-xl mb-2">어떤 걸 골라야 할지 모르겠어요</h3>
          <p className="text-gray-400 text-sm mb-6">
            커뮤니티에서 질문하거나, 1:1 컨설팅으로 맞춤 상담받아보세요
          </p>
          <a
            href="/community"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-white font-bold px-6 py-3 rounded-full transition-all hover:scale-105"
          >
            커뮤니티에서 물어보기
          </a>
        </div>
      </div>
    </main>
  );
}
