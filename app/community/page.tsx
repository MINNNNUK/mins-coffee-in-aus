import Link from "next/link";

const categories = ["전체", "워홀 준비", "카페 취업", "라떼 아트", "호주 생활"];

const posts = [
  {
    id: 1,
    category: "워홀 준비",
    title: "호주 워홀 비자 신청 완전 정복 — 2024년 최신 가이드",
    excerpt: "서브클래스 417과 462의 차이부터 신청 절차, 소요 기간까지 직접 경험한 내용을 정리했어요.",
    author: "Min",
    date: "2024.12.01",
    views: 1240,
    comments: 34,
    pinned: true,
  },
  {
    id: 2,
    category: "카페 취업",
    title: "호주 카페 면접에서 꼭 나오는 질문 10가지 (실전 답변 포함)",
    excerpt: "현지 카페 매니저가 실제로 물어보는 질문들과 어떻게 대답하면 합격률이 올라가는지 알려드려요.",
    author: "Min",
    date: "2024.11.28",
    views: 980,
    comments: 21,
    pinned: true,
  },
  {
    id: 3,
    category: "라떼 아트",
    title: "라떼 아트 하트 그리기 — 우유 스팀 온도가 핵심이에요",
    excerpt: "처음 라떼 아트를 배울 때 제일 막막했던 게 우유 스팀이었어요. 제가 실패한 경험을 바탕으로 알려드릴게요.",
    author: "Min",
    date: "2024.11.20",
    views: 756,
    comments: 18,
    pinned: false,
  },
  {
    id: 4,
    category: "호주 생활",
    title: "멜버른 vs 시드니 — 워홀러가 카페 취업하기 더 좋은 도시는?",
    excerpt: "두 도시 모두 살아봤어요. 카페 취업 난이도, 시급, 생활비 현실적으로 비교해드릴게요.",
    author: "Min",
    date: "2024.11.15",
    views: 1100,
    comments: 42,
    pinned: false,
  },
  {
    id: 5,
    category: "워홀 준비",
    title: "호주 워홀 출발 전 체크리스트 — 이것만 챙기면 됩니다",
    excerpt: "3년 전 제가 무작정 떠났을 때 몰라서 당황했던 것들, 미리 알았으면 좋았을 것들을 모았어요.",
    author: "Min",
    date: "2024.11.10",
    views: 890,
    comments: 27,
    pinned: false,
  },
  {
    id: 6,
    category: "카페 취업",
    title: "영어 이력서 처음 써보는 분들을 위한 카페 Resume 템플릿",
    excerpt: "실제로 제가 카페 지원할 때 썼던 이력서 구조를 공유해요. 복붙해서 쓸 수 있게 정리했어요.",
    author: "Min",
    date: "2024.11.05",
    views: 1350,
    comments: 56,
    pinned: false,
  },
];

const categoryColors: Record<string, string> = {
  "워홀 준비": "bg-sky-100 text-sky-700",
  "카페 취업": "bg-amber-100 text-amber-700",
  "라떼 아트": "bg-rose-100 text-rose-700",
  "호주 생활": "bg-green-100 text-green-700",
};

export default function CommunityPage() {
  return (
    <main className="pt-16 min-h-screen bg-[#fdf8f3]">
      {/* 헤더 */}
      <section className="bg-white border-b border-gray-100 py-16 px-6 text-center">
        <p className="text-amber-600 text-xs font-bold tracking-widest mb-3">COMMUNITY</p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          함께 준비하는 공간
        </h1>
        <p className="text-gray-500 text-base max-w-md mx-auto">
          호주 워홀 & 카페 취업을 준비하는 분들의 이야기가 모이는 곳
        </p>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* 카테고리 탭 */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all ${
                cat === "전체"
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-amber-300 hover:text-amber-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 글 목록 */}
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl p-6 hover:shadow-md transition-all cursor-pointer group border border-gray-50 hover:border-amber-100"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-3">
                    {post.pinned && (
                      <span className="text-xs bg-amber-800 text-white px-2 py-0.5 rounded-full font-medium">
                        📌 공지
                      </span>
                    )}
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${categoryColors[post.category]}`}>
                      {post.category}
                    </span>
                  </div>
                  <h2 className="font-bold text-gray-900 text-base mb-2 group-hover:text-amber-800 transition-colors leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 mt-4 text-xs text-gray-400">
                    <span className="font-medium text-gray-600">{post.author}</span>
                    <span>{post.date}</span>
                    <span>👁 {post.views.toLocaleString()}</span>
                    <span>💬 {post.comments}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* 글쓰기 버튼 */}
        <div className="mt-10 text-center">
          <button className="bg-amber-800 hover:bg-amber-700 text-white font-bold px-8 py-3 rounded-full transition-all hover:scale-105">
            + 글 작성하기
          </button>
        </div>

        {/* 질문 유도 배너 */}
        <div className="mt-12 bg-gradient-to-br from-amber-800 to-amber-600 rounded-3xl p-8 text-white text-center">
          <div className="text-3xl mb-3">🙋</div>
          <h3 className="font-bold text-xl mb-2">Min에게 직접 물어보세요</h3>
          <p className="text-amber-200 text-sm mb-6">
            워홀, 카페 취업, 라떼 아트 무엇이든 질문해요
          </p>
          <Link
            href="/store"
            className="inline-block bg-white text-amber-800 font-bold px-6 py-3 rounded-full hover:bg-amber-50 transition"
          >
            1:1 컨설팅 신청 →
          </Link>
        </div>
      </div>
    </main>
  );
}
