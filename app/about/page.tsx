import Link from "next/link";

const timeline = [
  {
    year: "2021",
    title: "한국에서 커피를 시작하다",
    desc: "동네 카페 아르바이트로 처음 에스프레소를 배웠어요. 라떼 아트에 빠져 퇴근 후마다 연습했어요.",
    icon: "🌱",
  },
  {
    year: "2022",
    title: "호주 워홀 결심 & 출발",
    desc: "더 넓은 세상에서 커피를 배우고 싶어 무작정 워홀 비자를 신청했어요. 영어도 서툴렀지만 일단 갔어요.",
    icon: "✈️",
  },
  {
    year: "2022–2023",
    title: "멜버른 카페에서 일하다",
    desc: "로컬 카페에 취업해 풀타임으로 일했어요. 호주 특유의 플랫화이트 문화와 스페셜티 커피를 배웠어요.",
    icon: "☕",
  },
  {
    year: "2023",
    title: "라떼 아트 컴피티션 참가",
    desc: "멜버른 지역 라떼 아트 대회에 나갔어요. 입상은 못 했지만 정말 많이 성장한 순간이었어요.",
    icon: "🎨",
  },
  {
    year: "2024",
    title: "경험을 나누기로 결심",
    desc: "호주 카페 취업을 준비하는 분들을 도와주고 싶어서 이 사이트를 만들었어요.",
    icon: "💡",
  },
];

const values = [
  {
    icon: "🫶",
    title: "진짜 경험만",
    desc: "인터넷에서 복붙한 정보가 아닌, 직접 겪은 것들만 이야기해요.",
  },
  {
    icon: "☕",
    title: "커피에 대한 진심",
    desc: "커피는 단순한 음료가 아니에요. 사람과 사람을 연결하는 매개체라고 생각해요.",
  },
  {
    icon: "🌏",
    title: "도전을 응원",
    desc: "낯선 나라에서 새로운 삶을 시작하는 모든 분들을 응원해요.",
  },
];

export default function AboutPage() {
  return (
    <main className="pt-16 min-h-screen bg-[#fdf8f3]">
      {/* 히어로 */}
      <section className="bg-[#1a0e07] py-24 px-6 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-600 rounded-full blur-[150px] opacity-10 pointer-events-none" />
        <div className="relative z-10">
          <div className="w-24 h-24 rounded-full bg-amber-600 mx-auto mb-6 flex items-center justify-center text-4xl">
            ☕
          </div>
          <p className="text-amber-400 text-xs font-bold tracking-widest mb-3">ABOUT MIN</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-5">
            안녕하세요, Min이에요
          </h1>
          <p className="text-gray-400 text-base max-w-md mx-auto leading-relaxed">
            호주에서 2년 넘게 바리스타로 일했어요.<br />
            그 경험을 혼자 간직하기 아까워서<br />이 공간을 만들었습니다.
          </p>
        </div>
      </section>

      {/* 스토리 타임라인 */}
      <section className="py-20 px-6 max-w-3xl mx-auto">
        <p className="text-amber-700 text-xs font-bold tracking-widest text-center mb-3">MY STORY</p>
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-14">Min의 커피 여정</h2>

        <div className="relative">
          {/* 타임라인 선 */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-amber-200 md:left-1/2" />

          <div className="flex flex-col gap-10">
            {timeline.map((item, i) => (
              <div
                key={item.year}
                className={`relative flex gap-6 md:gap-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* 아이콘 dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-10 h-10 bg-white border-2 border-amber-400 rounded-full flex items-center justify-center text-lg z-10 shadow-sm">
                  {item.icon}
                </div>

                {/* 내용 */}
                <div className={`ml-16 md:ml-0 md:w-5/12 ${i % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-50">
                    <span className="text-xs font-bold text-amber-600 mb-2 block">{item.year}</span>
                    <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 가치관 */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-amber-700 text-xs font-bold tracking-widest text-center mb-3">MY VALUES</p>
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-12">
            제가 소중히 생각하는 것들
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="text-center p-8 rounded-3xl bg-amber-50 hover:bg-amber-100 transition-colors">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center bg-[#fdf8f3]">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">같이 시작해볼까요?</h2>
        <p className="text-gray-500 mb-8">가이드북을 보거나, 커뮤니티에서 먼저 인사해요</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/store"
            className="bg-amber-800 hover:bg-amber-700 text-white font-bold px-8 py-3 rounded-full transition-all hover:scale-105"
          >
            가이드북 보기
          </Link>
          <Link
            href="/community"
            className="bg-white border border-gray-200 hover:border-amber-300 text-gray-700 font-bold px-8 py-3 rounded-full transition-all hover:text-amber-800"
          >
            커뮤니티 가기
          </Link>
        </div>
      </section>
    </main>
  );
}
