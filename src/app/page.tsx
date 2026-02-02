import { FadeIn } from "@/components/FadeIn";
import { Card } from "@/components/Card";

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-24">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-12 pt-12">
        <FadeIn delay={200}>
          <div className="w-48 h-48 rounded-full bg-gradient-to-tr from-primary to-blue-400 p-1">
            <div className="w-full h-full rounded-full bg-white dark:bg-neutral-900 flex items-center justify-center text-5xl font-bold text-primary">
              YT
            </div>
          </div>
        </FadeIn>
        <div className="space-y-4 text-center md:text-left">
          <FadeIn delay={400}>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">
              山田 太郎
            </h1>
          </FadeIn>
          <FadeIn delay={600}>
            <p className="text-xl md:text-2xl text-muted font-medium">
              教育に情熱を注ぐ「教師」
            </p>
          </FadeIn>
        </div>
      </section>

      {/* About Section */}
      <section className="space-y-8">
        <FadeIn>
          <h2 className="text-3xl font-bold">About Me</h2>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FadeIn delay={200}>
            <Card className="h-full">
              <h3 className="text-xl font-bold mb-4">自己紹介</h3>
              <p className="text-muted leading-relaxed">
                未来を担う子供たちの成長を支援することを使命とする教師です。
                日々の授業では、最新のテクノロジーを教育に取り入れ、
                主体的・対話的で深い学びの実現を目指しています。
              </p>
            </Card>
          </FadeIn>
          <FadeIn delay={400}>
            <Card gradient className="h-full">
              <h3 className="text-xl font-bold mb-4">教育理念</h3>
              <p className="leading-relaxed text-indigo-50">
                「共感と挑戦」を軸に、一人ひとりの個性を尊重し、
                失敗を恐れずに挑戦できる環境づくりを大切にしています。
              </p>
            </Card>
          </FadeIn>
        </div>
      </section>

      {/* Hobbies Section */}
      <section className="space-y-8">
        <FadeIn>
          <h2 className="text-3xl font-bold">Hobbies</h2>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FadeIn delay={200}>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">📚</span>
                <h3 className="text-2xl font-bold">読書</h3>
              </div>
              <p className="text-muted leading-relaxed">
                古典から現代文学、教育工学に関する専門書まで幅広く読みます。
                読書は新しい視点を与えてくれる、最も価値のある時間の一つです。
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={400}>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">✈️</span>
                <h3 className="text-2xl font-bold">旅行</h3>
              </div>
              <p className="text-muted leading-relaxed">
                国内外を問わず、知らない土地の文化や歴史に触れることが大好きです。
                旅先での経験は、教室での話の種にもなり、自分自身の成長にも繋がっています。
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-neutral-200 dark:border-neutral-800 text-center">
        <p className="text-muted text-sm">
          © 2026 Taro Yamada. Built with Next.js and Web Builder Skill.
        </p>
      </footer>
    </div>
  );
}

