import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col pt-16">
      {/* 히어로 */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1a0e07]">
        {/* 배경 원형 블러 */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-600 rounded-full blur-[120px] opacity-20 pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-amber-400 rounded-full blur-[100px] opacity-15 pointer-events-none" />

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <p className="text-amber-400 text-xs font-semibold tracking-[0.3em] uppercase mb-6">
            Australia Working Holiday × Barista Life
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-8">
            호주에서<br />
            <span className="text-amber-400">커피 한 잔</span>의<br />
            시작
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed mb-12 max-w-lg mx-auto">
            워홀 비자부터 카페 취업, 라떼 아트까지.<br />
            Min의 진짜 경험이 당신의 가이드가 됩니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/store"
              className="bg-amber-500 hover:bg-amber-400 text-white font-bold px-8 py-4 rounded-full transition-all hover:scale-105 hover:shadow-lg hover:shadow-amber-500/30"
            >
              가이드북 보기 →
            </Link>
            <Link
              href="/community"
              className="bg-white/10 hover:bg-white/20 text-white font-medium px-8 py-4 rounded-full border border-white/20 backdrop-blur-sm transition-all"
            >
              커뮤니티 참여
            </Link>
          </div>
        </div>

        {/* 스크롤 힌트 */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 text-xs flex flex-col items-center gap-2 animate-bounce">
          <span>scroll</span>
          <span>↓</span>
        </div>
      </section>

      {/* 숫자 통계 */}
      <section className="bg-amber-800 py-12 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center text-white">
          {[
            { num: "2년+", label: "호주 생활 경험" },
            { num: "3개+", label: "카페 근무 경력" },
            { num: "100+", label: "라떼 아트 완성" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold text-amber-300 mb-1">{stat.num}</div>
              <div className="text-sm text-amber-200">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 타겟 섹션 */}
      <section className="py-24 px-6 bg-[#fdf8f3]">
        <div className="max-w-5xl mx-auto">
          <p className="text-amber-700 text-sm font-semibold tracking-widest text-center mb-3">WHO IS THIS FOR</p>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">
            이런 분들을 위해 만들었어요
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "✈️",
                tag: "워홀 준비생",
                title: "호주로 떠나고 싶은데\n어디서 시작해야 할지 모르겠어",
                desc: "비자 신청, 준비물, 도착 후 정착까지 단계별로 알려드려요",
                color: "from-blue-50 to-sky-50",
                border: "border-sky-100",
              },
              {
                icon: "☕",
                tag: "카페 취업 희망자",
                title: "호주 카페에서\n일해보고 싶어",
                desc: "영어 이력서, 카페 면접 팁, 실제 근무 환경까지 전부 공개해요",
                color: "from-amber-50 to-orange-50",
                border: "border-amber-100",
              },
              {
                icon: "🎨",
                tag: "라떼 아트 입문자",
                title: "예쁜 라떼 아트\n직접 만들어보고 싶어",
                desc: "하트부터 로제타까지, 초보도 따라할 수 있는 단계별 가이드예요",
                color: "from-rose-50 to-pink-50",
                border: "border-rose-100",
              },
            ].map((item) => (
              <div
                key={item.tag}
                className={`rounded-3xl p-8 bg-gradient-to-br ${item.color} border ${item.border} hover:shadow-xl transition-all hover:-translate-y-1`}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <span className="text-xs font-bold text-gray-500 tracking-widest uppercase">{item.tag}</span>
                <h3 className="font-bold text-gray-900 text-lg mt-2 mb-3 whitespace-pre-line leading-snug">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 커뮤니티 CTA */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block bg-amber-100 text-amber-800 text-xs font-bold tracking-widest px-4 py-2 rounded-full mb-6">
            COMMUNITY
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">
            혼자 준비하지 마세요
          </h2>
          <p className="text-gray-500 text-lg mb-10 leading-relaxed">
            같은 꿈을 가진 사람들과 정보를 나누고<br />
            Min에게 직접 질문해보세요
          </p>
          <Link
            href="/community"
            className="inline-block bg-gray-900 hover:bg-gray-700 text-white font-bold px-10 py-4 rounded-full transition-all hover:scale-105"
          >
            커뮤니티 입장하기 →
          </Link>
        </div>
      </section>
    </main>
  );
}
