import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/5 via-purple-500/5 to-blue-400/5 animate-pulse"></div>
      </div>

      {/* Hero Section */}
      <section className="relative px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-4xl relative z-10">
          <div className="text-center">
            <div className="mb-8">
              <div className="relative mx-auto h-40 w-40 group">
                {/* Glowing outer ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-spin-slow opacity-75 blur-sm"></div>
                <div className="absolute inset-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-700 animate-pulse"></div>

                {/* Avatar container */}
                <div className="relative h-36 w-36 mx-auto mt-2 rounded-full overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-cyan-400/50 shadow-2xl">
                  {/* Real avatar image */}
                  <div className="relative h-full w-full">
                    <Image
                      src="/1.jpg"
                      alt="陈旭头像"
                      fill
                      className="object-cover"
                      priority
                    />

                    {/* Tech overlay effects */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 via-transparent to-purple-500/20 mix-blend-overlay"></div>

                    {/* Circuit-like pattern overlay */}
                    <div className="absolute inset-0 opacity-20">
                      <svg className="w-full h-full" viewBox="0 0 144 144" fill="none">
                        <circle cx="72" cy="72" r="40" stroke="currentColor" strokeWidth="1" className="text-cyan-400"/>
                        <circle cx="72" cy="72" r="30" stroke="currentColor" strokeWidth="0.5" className="text-purple-400"/>
                        <circle cx="72" cy="72" r="20" stroke="currentColor" strokeWidth="0.5" className="text-blue-400"/>
                        <line x1="32" y1="72" x2="112" y2="72" stroke="currentColor" strokeWidth="0.5" className="text-cyan-400/50"/>
                        <line x1="72" y1="32" x2="72" y2="112" stroke="currentColor" strokeWidth="0.5" className="text-cyan-400/50"/>
                        <circle cx="50" cy="50" r="2" fill="currentColor" className="text-cyan-400"/>
                        <circle cx="94" cy="50" r="2" fill="currentColor" className="text-purple-400"/>
                        <circle cx="50" cy="94" r="2" fill="currentColor" className="text-blue-400"/>
                        <circle cx="94" cy="94" r="2" fill="currentColor" className="text-green-400"/>
                      </svg>
                    </div>

                    {/* Scan lines effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent animate-bounce mix-blend-overlay"></div>

                    {/* Digital overlay effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-blue-400/10 animate-pulse mix-blend-overlay"></div>
                  </div>
                </div>

                {/* Status indicator */}
                <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-400 rounded-full border-2 border-gray-900 animate-pulse shadow-lg shadow-green-400/50"></div>
              </div>
            </div>

            <div className="space-y-6">
              <h1 className="text-6xl font-bold tracking-tight sm:text-7xl">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-pulse">
                  陈旭
                </span>
              </h1>

              <div className="text-xl leading-8 text-cyan-100 font-light">
                <span className="inline-block animate-fade-in-up animation-delay-200">区域运营经理</span>
                <span className="mx-4 text-cyan-400">|</span>
                <span className="inline-block animate-fade-in-up animation-delay-400">市场营销专家</span>
                <span className="mx-4 text-cyan-400">|</span>
                <span className="inline-block animate-fade-in-up animation-delay-600">团队管理者</span>
              </div>

              <p className="mt-6 text-lg text-gray-300 max-w-2xl mx-auto animate-fade-in-up animation-delay-800">
                拥有丰富的市场推广和团队管理经验，专注于业务增长和用户体验优化
              </p>
            </div>
          </div>
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-float animation-delay-0"></div>
          <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-purple-500 rounded-full animate-float animation-delay-1000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-blue-400 rounded-full animate-float animation-delay-2000"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6 lg:px-8 relative">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 sm:text-5xl mb-4">
              关于我
            </h2>
            <div className="mt-2 h-1 w-20 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded animate-pulse"></div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm border border-cyan-400/20 rounded-2xl shadow-2xl p-8 relative overflow-hidden">
            {/* Background grid */}
            <div className="absolute inset-0 opacity-5">
              <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div key={i} className="border border-cyan-400"></div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 relative z-10">
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-cyan-400 mb-6 flex items-center">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full mr-3 animate-pulse"></div>
                  基本信息
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center bg-gray-900/50 rounded-lg p-4 border-l-4 border-cyan-400">
                    <span className="text-gray-300 w-20">年龄:</span>
                    <span className="text-white font-semibold">35岁</span>
                  </div>
                  <div className="flex items-center bg-gray-900/50 rounded-lg p-4 border-l-4 border-purple-500">
                    <span className="text-gray-300 w-20">职位:</span>
                    <span className="text-white font-semibold">区域运营经理</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-purple-400 mb-6 flex items-center">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mr-3 animate-pulse"></div>
                  专业技能
                </h3>
                <div className="space-y-4">
                  <div className="skill-item">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">市场营销</span>
                      <span className="text-cyan-400 font-semibold">90%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-3 rounded-full animate-fill-90 shadow-lg shadow-cyan-400/50"></div>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">团队管理</span>
                      <span className="text-purple-400 font-semibold">85%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-purple-400 to-pink-500 h-3 rounded-full animate-fill-85 shadow-lg shadow-purple-400/50"></div>
                    </div>
                  </div>

                  <div className="skill-item">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">业务拓展</span>
                      <span className="text-green-400 font-semibold">88%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                      <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-3 rounded-full animate-fill-88 shadow-lg shadow-green-400/50"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16 px-6 lg:px-8 relative">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-500 sm:text-5xl mb-4">
              工作经历
            </h2>
            <div className="mt-2 h-1 w-20 bg-gradient-to-r from-purple-400 to-cyan-600 mx-auto rounded animate-pulse"></div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm border border-purple-400/20 rounded-2xl shadow-2xl p-8 relative overflow-hidden">
            {/* Circuit pattern background */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
                <path d="M10 10 L90 10 L90 90 L10 90 Z" stroke="currentColor" strokeWidth="0.5"/>
                <circle cx="20" cy="20" r="2" fill="currentColor"/>
                <circle cx="80" cy="20" r="2" fill="currentColor"/>
                <circle cx="20" cy="80" r="2" fill="currentColor"/>
                <circle cx="80" cy="80" r="2" fill="currentColor"/>
              </svg>
            </div>

            <div className="relative z-10">
              <div className="relative">
                {/* Animated timeline */}
                <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 via-purple-500 to-pink-500 animate-pulse shadow-lg shadow-cyan-400/30"></div>

                <div className="relative">
                  <div className="flex items-start space-x-6 mb-8">
                    <div className="relative">
                      <div className="w-6 h-6 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full border-4 border-gray-800 animate-pulse shadow-lg shadow-cyan-400/50"></div>
                    </div>

                    <div className="flex-1 bg-gray-900/50 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-sm">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <h3 className="text-2xl font-semibold text-cyan-400">
                          区域运营经理
                        </h3>
                        <span className="text-sm text-purple-400 bg-purple-900/30 px-3 py-1 rounded-full border border-purple-400/30">
                          2015.01 - 2017.09
                        </span>
                      </div>

                      <p className="text-cyan-300 font-medium mb-6 text-lg">
                        齐家网福清站
                      </p>

                      <div className="space-y-6">
                        <div className="border-l-4 border-cyan-400 pl-4">
                          <h4 className="font-semibold text-white mb-2 text-lg">市场推广</h4>
                          <p className="text-gray-300">
                            深入了解福清地区市场动态和竞争对手情况，制定并执行线上线下相结合的多元化营销方案。
                          </p>
                        </div>

                        <div className="border-l-4 border-purple-400 pl-4">
                          <h4 className="font-semibold text-white mb-2 text-lg">商场运营</h4>
                          <p className="text-gray-300">
                            策划并组织各类线上线下推广活动，如商场活动、促销活动、会员活动等，结合线上线下营销手段，全面覆盖目标受众。
                          </p>
                        </div>

                        <div>
                          <h4 className="font-semibold text-white mb-4 text-lg flex items-center">
                            <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                            重要成果
                          </h4>
                          <div className="grid sm:grid-cols-2 gap-4">
                            <div className="bg-gradient-to-br from-cyan-900/50 to-blue-900/50 border border-cyan-400/30 p-6 rounded-xl backdrop-blur-sm hover:scale-105 transition-transform">
                              <div className="text-3xl font-bold text-cyan-400 mb-2">1亿+</div>
                              <div className="text-gray-300">区域GMV</div>
                              <div className="w-full bg-gray-700 rounded-full h-1 mt-2">
                                <div className="bg-cyan-400 h-1 rounded-full w-full animate-pulse"></div>
                              </div>
                            </div>

                            <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-400/30 p-6 rounded-xl backdrop-blur-sm hover:scale-105 transition-transform">
                              <div className="text-3xl font-bold text-purple-400 mb-2">15万+</div>
                              <div className="text-gray-300">私域用户</div>
                              <div className="w-full bg-gray-700 rounded-full h-1 mt-2">
                                <div className="bg-purple-400 h-1 rounded-full w-full animate-pulse"></div>
                              </div>
                            </div>

                            <div className="bg-gradient-to-br from-green-900/50 to-emerald-900/50 border border-green-400/30 p-6 rounded-xl backdrop-blur-sm hover:scale-105 transition-transform">
                              <div className="text-3xl font-bold text-green-400 mb-2">30+</div>
                              <div className="text-gray-300">开城数量</div>
                              <div className="w-full bg-gray-700 rounded-full h-1 mt-2">
                                <div className="bg-green-400 h-1 rounded-full w-full animate-pulse"></div>
                              </div>
                            </div>

                            <div className="bg-gradient-to-br from-orange-900/50 to-red-900/50 border border-orange-400/30 p-6 rounded-xl backdrop-blur-sm hover:scale-105 transition-transform">
                              <div className="text-3xl font-bold text-orange-400 mb-2">50万</div>
                              <div className="text-gray-300">团队奖金</div>
                              <div className="w-full bg-gray-700 rounded-full h-1 mt-2">
                                <div className="bg-orange-400 h-1 rounded-full w-full animate-pulse"></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6 lg:px-8 relative">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-500 sm:text-5xl mb-4">
              联系方式
            </h2>
            <div className="mt-2 h-1 w-20 bg-gradient-to-r from-green-400 to-cyan-600 mx-auto rounded animate-pulse"></div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm border border-green-400/20 rounded-2xl shadow-2xl p-8 relative overflow-hidden">
            <div className="text-center relative z-10">
              <div className="inline-flex items-center space-x-4 bg-gray-900/60 border border-cyan-400/30 rounded-xl px-8 py-6 hover:scale-105 transition-transform">
                <div className="p-3 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-white font-medium text-xl">
                  371344823@qq.com
                </span>
              </div>
              <p className="mt-8 text-gray-300 text-lg">
                期待与您的交流合作 🚀
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-700/50 bg-gray-900/30 backdrop-blur-sm">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <p className="text-center text-gray-400">
            © 2024 陈旭. All rights reserved. |
            <span className="text-cyan-400 ml-2">Designed with ❤️ and Technology</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
