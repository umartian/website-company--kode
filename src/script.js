import lottie from 'lottie-web';

const pages = {
    home: `
        <section class="pt-40 pb-24 relative overflow-hidden bg-white">
            <div class="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <div class="absolute -top-[10%] -right-[10%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full"></div>
                <div class="absolute -bottom-[10%] -left-[10%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full"></div>
            </div>
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="text-center max-w-4xl mx-auto">
                    <h1 class="text-5xl md:text-7xl font-black text-ink leading-[1] tracking-[-0.03em] mb-8 animate-fade-in-up" style="animation-delay: 0.1s">
                        Build. Scale. <span class="text-secondary">Automate.</span> Transform.
                    </h1>
                    <p class="text-xl md:text-2xl text-description max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in-up" style="animation-delay: 0.2s">
                        Helping businesses build efficient CRM & ERP systems, Global Teams, and prepare for the AI era.
                    </p>
                    <div class="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up" style="animation-delay: 0.3s">
                        <button onclick="window.navigateTo('contact')" class="btn-primary text-lg px-10 py-4 flex items-center justify-center gap-2">
                            How We Work <i data-lucide="arrow-right" class="w-5 h-5"></i>
                        </button>
                    </div>
                </div>
            </div>
        </section>

        <div class="py-10 border-y border-border bg-white">
            <p class="text-center mono-label mb-8">Trusted by Industry Leaders</p>
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-6 sm:gap-10 md:gap-14">
                    <img src="/images/accelpay.png" alt="Accelpay" class="h-5 md:h-6" referrerPolicy="no-referrer">
                    <img src="/images/captainU.webp" alt="CaptainU" class="h-7 md:h-8" referrerPolicy="no-referrer">
                    <img src="/images/examroom.png" alt="Examroom.ai" class="h-5 md:h-6" referrerPolicy="no-referrer">
                    <img src="/images/krossover.avif" alt="Krossover" class="h-5 md:h-6" referrerPolicy="no-referrer">
                    <img src="/images/treecard.png" alt="Treecard" class="h-7 md:h-8" referrerPolicy="no-referrer">
                    <img src="/images/sportstg.png" alt="SportsTG" class="h-7 md:h-8" referrerPolicy="no-referrer">
                    <img src="/images/sportsvisio.png" alt="Sportsvisio" class="h-5 md:h-6" referrerPolicy="no-referrer">
                    <img src="/images/bonzi.png" alt="Bonzi" class="h-7 md:h-8" referrerPolicy="no-referrer">
                </div>
            </div>
        </div>

        <section class="py-24 bg-surface">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
                    <div>
                        <h2 class="text-3xl md:text-5xl font-black text-ink tracking-[-0.03em] mb-8 leading-[1.1]">
                            Own Your Data.<br />
                            <span class="text-secondary">Empower Your Growth.</span>
                        </h2>
                        <p class="text-lg text-description leading-relaxed mb-8">
                            Most businesses rely on scattered spreadsheets, disconnected apps, and manual workflows. Kodegear brings it all together — so you can run your business from one powerful system and make decisions backed by data.
                        </p>
                        <div class="space-y-4">
                            <div class="flex items-center gap-3">
                                <div class="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center">
                                    <i data-lucide="zap" class="w-3 h-3 text-secondary"></i>
                                </div>
                                <span class="font-semibold text-ink">Full control of your technology stack</span>
                            </div>
                            <div class="flex items-center gap-3">
                                <div class="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center">
                                    <i data-lucide="zap" class="w-3 h-3 text-secondary"></i>
                                </div>
                                <span class="font-semibold text-ink">No platform lock-in or hidden fees</span>
                            </div>
                            <div class="flex items-center gap-3">
                                <div class="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center">
                                    <i data-lucide="zap" class="w-3 h-3 text-secondary"></i>
                                </div>
                                <span class="font-semibold text-ink">AI-ready data infrastructure</span>
                            </div>
                        </div>
                    </div>
                    <div class="relative flex items-center justify-center">
                        <div id="lottie-container" class="w-full max-w-2xl scale-125 md:scale-150">
                            <!-- Lottie Animation will be injected here -->
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div class="p-10 rounded-3xl bg-surface border border-border hover:border-secondary/30 transition-all group">
                        <div class="w-20 h-20 mb-8 group-hover:scale-110 transition-transform">
                            <svg viewBox="0 0 100 100" class="w-full h-full stroke-secondary fill-none stroke-[1.5]">
                                <path d="M50 5 L95 50 L50 95 L5 50 Z" />
                                <path d="M50 20 L80 50 L50 80 L20 50 Z" />
                                <rect x="35" y="35" width="30" height="30" />
                                <path d="M50 40 L60 50 L50 60 L40 50 Z" />
                            </svg>
                        </div>
                        <h3 class="text-2xl font-black text-ink mb-4 tracking-tight">Diverse Partnerships</h3>
                        <p class="text-description leading-relaxed mb-6">Keep full control of your data. No platform lock-in, no expensive licenses.</p>
                        <a href="#" class="inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-secondary transition-colors">
                            Learn more <i data-lucide="arrow-right" class="w-4 h-4"></i>
                        </a>
                    </div>
                    <div class="p-10 rounded-3xl bg-surface border border-border hover:border-secondary/30 transition-all group">
                        <div class="w-20 h-20 mb-8 group-hover:scale-110 transition-transform">
                            <svg viewBox="0 0 100 100" class="w-full h-full stroke-secondary fill-none stroke-[1.5]">
                                <circle cx="50" cy="50" r="45" />
                                <ellipse cx="50" cy="50" rx="45" ry="15" />
                                <ellipse cx="50" cy="50" rx="15" ry="45" />
                                <circle cx="50" cy="50" r="30" />
                                <circle cx="50" cy="50" r="15" />
                            </svg>
                        </div>
                        <h3 class="text-2xl font-bold text-ink mb-4">AI-Ready Systems</h3>
                        <p class="text-description leading-relaxed mb-6">Unlock Insights from Data & Turn it into Actionable Insights.</p>
                        <a href="#" class="inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-secondary transition-colors">
                            Learn more <i data-lucide="arrow-right" class="w-4 h-4"></i>
                        </a>
                    </div>
                    <div class="p-10 rounded-3xl bg-surface border border-border hover:border-secondary/30 transition-all group">
                        <div class="w-20 h-20 mb-8 group-hover:scale-110 transition-transform">
                            <svg viewBox="0 0 100 100" class="w-full h-full stroke-secondary fill-none stroke-[1.5]">
                                <rect x="10" y="10" width="80" height="80" />
                                <line x1="10" y1="20" x2="90" y2="20" />
                                <line x1="10" y1="35" x2="90" y2="35" />
                                <line x1="10" y1="55" x2="90" y2="55" />
                                <line x1="10" y1="80" x2="90" y2="80" />
                                <line x1="20" y1="10" x2="20" y2="90" />
                                <line x1="35" y1="10" x2="35" y2="90" />
                                <line x1="55" y1="10" x2="55" y2="90" />
                                <line x1="80" y1="10" x2="80" y2="90" />
                            </svg>
                        </div>
                        <h3 class="text-2xl font-bold text-ink mb-4">Global Talent</h3>
                        <p class="text-description leading-relaxed mb-6">Blend Automation with Global Talent to scale efficiently.</p>
                        <a href="#" class="inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-secondary transition-colors">
                            Learn more <i data-lucide="arrow-right" class="w-4 h-4"></i>
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <section class="py-24 bg-white border-y border-border">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-20">
                    <h2 class="text-3xl md:text-4xl font-extrabold text-ink tracking-tight mb-6">
                        From Manual Chaos to <span class="text-secondary">AI Clarity</span>
                    </h2>
                    <p class="text-xl text-description">Our proven four-stage evolution for your business.</p>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div class="relative group">
                        <div class="bg-white p-10 rounded-3xl border border-border shadow-sm h-full flex flex-col group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-300">
                            <span class="text-4xl font-black text-secondary/10 mb-6 block">01</span>
                            <h3 class="text-2xl font-bold text-ink mb-4">Build</h3>
                            <p class="text-description leading-relaxed">We map your processes and design a custom operations framework. Infinitely Scalable</p>
                        </div>
                        <div class="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-border z-10"></div>
                    </div>
                    <div class="relative group">
                        <div class="bg-white p-10 rounded-3xl border border-border shadow-sm h-full flex flex-col group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-300">
                            <span class="text-4xl font-black text-secondary/10 mb-6 block">02</span>
                            <h3 class="text-2xl font-bold text-ink mb-4">Scale</h3>
                            <p class="text-description leading-relaxed">Use our intuitive drag-and-drop editor, smart tools stunning designs.</p>
                        </div>
                        <div class="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-border z-10"></div>
                    </div>
                    <div class="relative group">
                        <div class="bg-white p-10 rounded-3xl border border-border shadow-sm h-full flex flex-col group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-300">
                            <span class="text-4xl font-black text-secondary/10 mb-6 block">03</span>
                            <h3 class="text-2xl font-bold text-ink mb-4">Automate</h3>
                            <p class="text-description leading-relaxed">Implement CRM/ERP to unify finance, sales, and operations under one platform.</p>
                        </div>
                        <div class="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-border z-10"></div>
                    </div>
                    <div class="relative group">
                        <div class="bg-white p-10 rounded-3xl border border-border shadow-sm h-full flex flex-col group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-300">
                            <span class="text-4xl font-black text-secondary/10 mb-6 block">04</span>
                            <h3 class="text-2xl font-bold text-ink mb-4">Transform</h3>
                            <p class="text-description leading-relaxed">Add AI and analytics tools like Snowflake, Power BI, or Microsoft Copilot.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="py-32 bg-surface overflow-hidden relative">
            <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 blur-[120px] rounded-full pointer-events-none"></div>
            
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="text-center mb-20">
                    <div class="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-bold mb-6">
                        <i data-lucide="heart" class="w-3.5 h-3.5"></i>
                        <span>CLIENT SUCCESS</span>
                    </div>
                    <h2 class="text-3xl md:text-5xl font-extrabold text-ink tracking-tight mb-6">What our <span class="text-secondary">clients</span> say</h2>
                    <p class="text-xl text-description max-w-2xl mx-auto">Trusted by industry leaders across the globe to deliver excellence and innovation.</p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div class="testimonial-card group">
                        <div class="mb-8 flex gap-1">
                            <i data-lucide="star" class="w-4 h-4 fill-secondary text-secondary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-secondary text-secondary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-secondary text-secondary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-secondary text-secondary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-secondary text-secondary"></i>
                        </div>
                        <p class="text-xl font-bold text-ink leading-tight mb-10 relative z-10">“What began as a small offshore group became a mission-critical operation—delivering with consistency, speed, and precision.”</p>
                        <div class="flex items-center gap-4 mt-auto">
                            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80" alt="Head of Operations" class="w-14 h-14 rounded-2xl object-cover border border-border">
                            <div>
                                <p class="font-bold text-ink text-sm uppercase tracking-wider">Head of Operations</p>
                                <p class="text-secondary text-xs font-bold">Sports Technology Company</p>
                            </div>
                        </div>
                    </div>

                    <div class="testimonial-card group md:translate-y-8">
                        <div class="mb-8 flex gap-1">
                            <i data-lucide="star" class="w-4 h-4 fill-secondary text-secondary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-secondary text-secondary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-secondary text-secondary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-secondary text-secondary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-secondary text-secondary"></i>
                        </div>
                        <p class="text-xl font-bold text-ink leading-tight mb-10 relative z-10">“Assistantly has been a game-changer for our scaling efforts. The talent quality is unmatched and the integration was seamless.”</p>
                        <div class="flex items-center gap-4 mt-auto">
                            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80" alt="Founder" class="w-14 h-14 rounded-2xl object-cover border border-border">
                            <div>
                                <p class="font-bold text-ink text-sm uppercase tracking-wider">Founder</p>
                                <p class="text-secondary text-xs font-bold">SaaS Growth Co</p>
                            </div>
                        </div>
                    </div>

                    <div class="testimonial-card group">
                        <div class="mb-8 flex gap-1">
                            <i data-lucide="star" class="w-4 h-4 fill-secondary text-secondary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-secondary text-secondary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-secondary text-secondary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-secondary text-secondary"></i>
                            <i data-lucide="star" class="w-4 h-4 fill-secondary text-secondary"></i>
                        </div>
                        <p class="text-xl font-bold text-ink leading-tight mb-10 relative z-10">“The AI transformation Kodegear implemented saved us hundreds of hours in manual data entry and improved our accuracy by 99%.”</p>
                        <div class="flex items-center gap-4 mt-auto">
                            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80" alt="CEO" class="w-14 h-14 rounded-2xl object-cover border border-border">
                            <div>
                                <p class="font-bold text-ink text-sm uppercase tracking-wider">CEO</p>
                                <p class="text-secondary text-xs font-bold">Nexus Logistics</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="py-32 bg-[url('/images/bottom2.avif')] bg-cover bg-center text-white relative overflow-hidden">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center relative">
                    <div class="relative z-10 max-w-4xl mx-auto">
                        <h2 class="text-3xl md:text-5xl font-black tracking-[-0.03em] mb-8 leading-[1] text-white">Ready to scale your team?</h2>
                        <p class="text-lg font-medium mb-12 max-w-2xl mx-auto text-white">Join the industry leaders scaling with AI-ready systems and world-class talent.</p>
                        <button class="bg-white text-ink px-12 py-6 rounded-full text-xl font-bold hover:shadow-2xl hover:scale-105 transition-all shadow-xl">Get Started Now</button>
                    </div>
                </div>
            </div>
        </section>
    `,
    about: `
        <section class="pt-40 pb-24 bg-surface relative overflow-hidden">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div class="max-w-3xl">
                        <h1 class="text-4xl md:text-6xl font-black text-ink leading-[1] tracking-[-0.03em] mb-8 animate-fade-in-up">
                            We believe technology should <span class="text-secondary">empower</span>, not overwhelm.
                        </h1>
                        <p class="text-xl md:text-2xl text-description leading-relaxed mb-12 animate-fade-in-up" style="animation-delay: 0.1s">
                            One mission: to help businesses grow through clarity, systems, and smart automation. A new kind of partner — one that manages everything from operations setup to ERP implementation, outsourcing, and eventually AI-driven insights.
                        </p>
                    </div>
                    <div class="relative animate-fade-in-up" style="animation-delay: 0.2s">
                        <div class="absolute -inset-10 bg-secondary/10 blur-[100px] rounded-full opacity-50"></div>
                        <img src="/images/crystal-final.avif" alt="Crystal Final" class="relative w-full h-auto object-contain" referrerPolicy="no-referrer">
                    </div>
                </div>
            </div>
            <div class="absolute -right-20 top-0 w-96 h-96 bg-accent/5 blur-[100px] rounded-full"></div>
        </section>

        <section class="py-24 bg-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
                    <div>
                        <h2 class="text-3xl md:text-4xl font-extrabold text-ink mb-8 tracking-tight">Built by experts who understand your challenges</h2>
                        <p class="text-lg text-description leading-relaxed mb-8">
                            Our team brings decades of combined experience in ERP implementation, business operations, software development, and AI integration. We've worked with startups, scale-ups, and established businesses across diverse industries.
                        </p>
                        <p class="text-lg text-description leading-relaxed">
                            What sets us apart? We don't just implement technology — we partner with you to understand your unique workflows, challenges, and growth goals. Your success is our success.
                        </p>
                    </div>
                    <div class="grid grid-cols-2 gap-6">
                        <div class="p-8 rounded-3xl bg-surface border border-border shadow-sm">
                            <div class="mb-4 h-12 w-12">
                                <svg viewBox="0 0 36 36" class="w-full h-full transform -rotate-90">
                                    <path class="text-border" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-width="3" />
                                    <path class="text-secondary animate-fill" stroke-dasharray="98, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-width="3" />
                                </svg>
                            </div>
                            <div class="text-3xl font-black text-ink mb-1 tracking-tighter">98%</div>
                            <div class="mono-label">Customer Satisfaction</div>
                        </div>
                        <div class="p-8 rounded-3xl bg-surface border border-border shadow-sm">
                            <div class="mb-4 h-12 w-full flex items-end gap-1">
                                <div class="w-1/4 bg-secondary/20 h-1/3 rounded-t-sm"></div>
                                <div class="w-1/4 bg-secondary/40 h-1/2 rounded-t-sm"></div>
                                <div class="w-1/4 bg-secondary/60 h-3/4 rounded-t-sm"></div>
                                <div class="w-1/4 bg-secondary h-full rounded-t-sm animate-grow"></div>
                            </div>
                            <div class="text-3xl font-black text-ink mb-1 tracking-tighter">40%</div>
                            <div class="mono-label">Faster Launch Time</div>
                        </div>
                        <div class="p-8 rounded-3xl bg-surface border border-border shadow-sm">
                            <div class="mb-4 h-12 w-full">
                                <svg viewBox="0 0 100 50" class="w-full h-full overflow-visible">
                                    <path d="M0 50 L20 50 L20 40 L40 40 L40 30 L60 30 L60 20 L80 20 L80 10 L100 10" fill="none" stroke="currentColor" stroke-width="4" class="text-secondary animate-draw" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </div>
                            <div class="text-3xl font-black text-ink mb-1 tracking-tighter">10+</div>
                            <div class="mono-label">Years of Experience</div>
                        </div>
                        <div class="p-8 rounded-3xl bg-surface border border-border shadow-sm">
                            <div class="mb-4 h-12 w-full">
                                <svg viewBox="0 0 100 50" class="w-full h-full overflow-visible">
                                    <path d="M0 50 C20 50, 40 40, 50 25 S 80 10, 100 0" fill="none" stroke="currentColor" stroke-width="4" class="text-secondary animate-draw" stroke-linecap="round"/>
                                    <circle cx="100" cy="0" r="4" class="fill-secondary animate-pulse"/>
                                </svg>
                            </div>
                            <div class="text-3xl font-black text-ink mb-1 tracking-tighter">65%</div>
                            <div class="mono-label">Productivity Gains</div>
                        </div>
                    </div>
                </div>

                <div class="bg-surface rounded-[3rem] p-12 md:p-20 border border-border">
                    <h2 class="text-3xl font-bold text-ink mb-12 text-center">Why we exist</h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div class="flex gap-6">
                            <div class="w-12 h-12 rounded-2xl bg-white border border-border flex items-center justify-center shrink-0 shadow-sm">
                                <i data-lucide="target" class="text-secondary w-6 h-6"></i>
                            </div>
                            <div>
                                <h3 class="text-xl font-bold text-ink mb-2">Fragmented Workflows</h3>
                                <p class="text-description leading-relaxed">Workflow is too fragmented. We combine essential tools into one experience.</p>
                            </div>
                        </div>
                        <div class="flex gap-6">
                            <div class="w-12 h-12 rounded-2xl bg-white border border-border flex items-center justify-center shrink-0 shadow-sm">
                                <i data-lucide="target" class="text-secondary w-6 h-6"></i>
                            </div>
                            <div>
                                <h3 class="text-xl font-bold text-ink mb-2">Tool Overwhelm</h3>
                                <p class="text-description leading-relaxed">Companies drowning in tools they didn't understand. We provide clarity.</p>
                            </div>
                        </div>
                        <div class="flex gap-6">
                            <div class="w-12 h-12 rounded-2xl bg-white border border-border flex items-center justify-center shrink-0 shadow-sm">
                                <i data-lucide="target" class="text-secondary w-6 h-6"></i>
                            </div>
                            <div>
                                <h3 class="text-xl font-bold text-ink mb-2">Speed Matters</h3>
                                <p class="text-description leading-relaxed">Speed matters. We optimize for fast execution without compromising quality.</p>
                            </div>
                        </div>
                        <div class="flex gap-6">
                            <div class="w-12 h-12 rounded-2xl bg-white border border-border flex items-center justify-center shrink-0 shadow-sm">
                                <i data-lucide="target" class="text-secondary w-6 h-6"></i>
                            </div>
                            <div>
                                <h3 class="text-xl font-bold text-ink mb-2">Human-Centric Design</h3>
                                <p class="text-description leading-relaxed">Tools should work for people—not the other way around. We design with empathy and clarity.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="py-24 bg-white border-t border-border">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-20">
                    <h2 class="text-3xl md:text-5xl font-black text-ink mb-6 tracking-[-0.03em]">Meet the Team</h2>
                    <p class="text-xl md:text-2xl text-description max-w-2xl mx-auto">
                        We’re a small but passionate & competent team of operators and business developers who believe that great teams create great outcomes.
                    </p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div class="group">
                        <div class="aspect-square rounded-3xl bg-[#FCD34D] border border-border mb-6 flex items-center justify-center relative overflow-hidden group-hover:border-secondary/30 transition-all">
                            <img src="https://img.freepik.com/free-photo/portrait-white-man-isolated_53876-40306.jpg?w=740&t=st=1709468000~exp=1709468600~hmac=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6" alt="Sid Kavalu" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 mix-blend-multiply opacity-90">
                        </div>
                        <h3 class="text-xl font-bold text-ink">Sid Kavalu</h3>
                        <p class="text-description font-medium">Founder/CEO</p>
                    </div>
                    <div class="group">
                        <div class="aspect-square rounded-3xl bg-[#FB923C] border border-border mb-6 flex items-center justify-center relative overflow-hidden group-hover:border-secondary/30 transition-all">
                            <img src="https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg?w=740&t=st=1709468000~exp=1709468600~hmac=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6" alt="Naveen" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 mix-blend-multiply opacity-90">
                        </div>
                        <h3 class="text-xl font-bold text-ink">Naveen</h3>
                        <p class="text-description font-medium">Operations</p>
                    </div>
                    <div class="group">
                        <div class="aspect-square rounded-3xl bg-[#F472B6] border border-border mb-6 flex items-center justify-center relative overflow-hidden group-hover:border-secondary/30 transition-all">
                            <img src="https://img.freepik.com/free-photo/portrait-young-businesswoman-holding-eyeglasses-hand-against-gray-background_23-2148029483.jpg?w=740&t=st=1709468000~exp=1709468600~hmac=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6" alt="Neha" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 mix-blend-multiply opacity-90">
                        </div>
                        <h3 class="text-xl font-bold text-ink">Neha</h3>
                        <p class="text-description font-medium">Marketing</p>
                    </div>
                    <div class="group">
                        <div class="aspect-square rounded-3xl bg-[#60A5FA] border border-border mb-6 flex items-center justify-center relative overflow-hidden group-hover:border-secondary/30 transition-all">
                            <img src="https://img.freepik.com/free-photo/handsome-confident-smiling-man-with-hands-crossed-chest_176420-18743.jpg?w=740&t=st=1709468000~exp=1709468600~hmac=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6" alt="TT" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 mix-blend-multiply opacity-90">
                        </div>
                        <h3 class="text-xl font-bold text-ink">TT</h3>
                        <p class="text-description font-medium">Operations</p>
                    </div>
                </div>
                <div class="mt-24 text-center">
                    <div class="inline-block p-12 rounded-[3rem] bg-accent/5 border border-accent/10">
                        <h3 class="text-2xl font-bold text-ink mb-4">Join us in building tools that make teamwork faster, clearer, and more connected.</h3>
                        <button class="btn-primary">View Open Positions</button>
                    </div>
                </div>
            </div>
        </section>
    `,
    services: `
        <section class="pt-40 pb-24 bg-surface relative overflow-hidden">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div class="max-w-3xl">
                        <h1 class="text-4xl md:text-6xl font-black text-ink leading-[1] tracking-[-0.03em] mb-8 animate-fade-in-up">
                            Everything you need to <span class="text-secondary">build, scale, and automate</span> — under one roof.
                        </h1>
                        <p class="text-xl md:text-2xl text-description leading-relaxed mb-12 animate-fade-in-up" style="animation-delay: 0.1s">
                            Kodegear offers a complete transformation stack that takes your business from fragmented to future-ready.
                        </p>
                    </div>
                    <div class="relative animate-fade-in-up" style="animation-delay: 0.2s">
                        <div class="absolute -inset-10 bg-secondary/10 blur-[100px] rounded-full opacity-50"></div>
                        <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80" alt="Modern Corporate Office" class="relative w-full h-auto object-cover rounded-3xl shadow-2xl" referrerPolicy="no-referrer">
                    </div>
                </div>
            </div>
        </section>

        <section class="py-24 bg-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 gap-12">
                    <div class="p-12 rounded-[3rem] bg-surface border border-border flex flex-col md:flex-row gap-12 items-start hover:shadow-xl transition-all duration-300">
                        <div class="w-full md:w-1/3 shrink-0">
                            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" alt="Global Talent Team" class="w-full h-64 object-cover rounded-2xl shadow-lg" referrerPolicy="no-referrer">
                        </div>
                        <div class="w-full md:w-2/3">
                            <h2 class="text-3xl font-black text-ink mb-6 tracking-tight">Outsourcing & Staff Augmentation</h2>
                            <p class="text-lg text-description leading-relaxed mb-8">Grow your team without growing your payroll. We connect you with pre-vetted professionals through our global network. Our team manages onboarding, training, and integration, so you focus on results — not recruitment.</p>
                            <div class="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mono-label mb-8">
                                <i data-lucide="zap" class="w-3.5 h-3.5"></i>
                                <span>Result: Scalable, cost-efficient talent to keep you lean and fast.</span>
                            </div>
                        </div>
                    </div>
                    <div class="p-12 rounded-[3rem] bg-surface border border-border flex flex-col md:flex-row gap-12 items-start hover:shadow-xl transition-all duration-300">
                        <div class="w-full md:w-1/3 shrink-0">
                            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" alt="CRM & ERP Analytics" class="w-full h-64 object-cover rounded-2xl shadow-lg" referrerPolicy="no-referrer">
                        </div>
                        <div class="w-full md:w-2/3">
                            <h2 class="text-3xl font-black text-ink mb-6 tracking-tight">CRM & ERP Implementation</h2>
                            <p class="text-lg text-description leading-relaxed mb-8">Your all-in-one system. We specialize in platforms that unites sales, finance, HR, inventory, and CRM into one cohesive system. You own the data. You control the roadmap. Our certified consultants handle setup, migration, and custom modules so your business runs seamlessly.</p>
                            <div class="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mono-label mb-8">
                                <i data-lucide="zap" class="w-3.5 h-3.5"></i>
                                <span>Result: End-to-end visibility and smarter decisions.</span>
                            </div>
                        </div>
                    </div>
                    <div class="p-12 rounded-[3rem] bg-surface border border-border flex flex-col md:flex-row gap-12 items-start hover:shadow-xl transition-all duration-300">
                        <div class="w-full md:w-1/3 shrink-0">
                            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80" alt="Brand Strategy Meeting" class="w-full h-64 object-cover rounded-2xl shadow-lg" referrerPolicy="no-referrer">
                        </div>
                        <div class="w-full md:w-2/3">
                            <h2 class="text-3xl font-black text-ink mb-6 tracking-tight">Brand & Content Strategy</h2>
                            <p class="text-lg text-description leading-relaxed mb-8">Operations tell your story inside. We help you tell it outside. A strong brand completes the transformation. Our creative team builds your content strategy, manages social media, and crafts marketing assets that reflect your new digital capability.</p>
                            <div class="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mono-label mb-8">
                                <i data-lucide="zap" class="w-3.5 h-3.5"></i>
                                <span>Result: A professional, consistent brand that mirrors your operational excellence.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="py-32 bg-[url('/images/bottom2.avif')] bg-cover bg-center text-white relative overflow-hidden">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center relative">
                    <div class="relative z-10 max-w-4xl mx-auto">
                        <h2 class="text-3xl md:text-5xl font-black tracking-[-0.03em] mb-8 leading-[1] text-white">Ready to scale your team?</h2>
                        <p class="text-lg font-medium mb-12 max-w-2xl mx-auto text-white">Join the industry leaders scaling with AI-ready systems and world-class talent.</p>
                        <button class="bg-white text-ink px-12 py-6 rounded-full text-xl font-bold hover:shadow-2xl hover:scale-105 transition-all shadow-xl">Get Started Now</button>
                    </div>
                </div>
            </div>
        </section>
    `,
    contact: `
        <section class="pt-40 pb-24 bg-surface relative overflow-hidden">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div class="max-w-3xl">
                        <h1 class="text-4xl md:text-6xl font-black text-ink leading-[1] tracking-[-0.03em] mb-8 animate-fade-in-up">
                            Get in <span class="text-secondary">touch</span> with us
                        </h1>
                        <p class="text-xl md:text-2xl text-description leading-relaxed animate-fade-in-up" style="animation-delay: 0.1s">
                            Have questions, need help, or want to discover more about Kodegear? We're here to support you every step of the way.
                        </p>
                    </div>
                    <div class="relative animate-fade-in-up" style="animation-delay: 0.2s">
                        <div class="absolute -inset-10 bg-secondary/10 blur-[100px] rounded-full opacity-50"></div>
                        <img src="https://images.unsplash.com/photo-1516387938699-a93567ec168e?auto=format&fit=crop&w=1200&q=80" alt="Contact Hero" class="relative w-full h-auto object-cover rounded-3xl shadow-2xl" referrerPolicy="no-referrer">
                    </div>
                </div>
            </div>
        </section>

        <section class="py-24 bg-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div>
                        <form class="space-y-6">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div class="space-y-2">
                                    <label class="mono-label">Name*</label>
                                    <input type="text" class="w-full p-4 rounded-2xl bg-surface border border-border focus:border-accent outline-none transition-colors" placeholder="John Doe">
                                </div>
                                <div class="space-y-2">
                                    <label class="mono-label">Email*</label>
                                    <input type="email" class="w-full p-4 rounded-2xl bg-surface border border-border focus:border-accent outline-none transition-colors" placeholder="john@example.com">
                                </div>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div class="space-y-2">
                                    <label class="mono-label">Company*</label>
                                    <input type="text" class="w-full p-4 rounded-2xl bg-surface border border-border focus:border-accent outline-none transition-colors" placeholder="Acme Inc">
                                </div>
                                <div class="space-y-2">
                                    <label class="mono-label">Phone*</label>
                                    <input type="tel" class="w-full p-4 rounded-2xl bg-surface border border-border focus:border-accent outline-none transition-colors" placeholder="+1 (555) 000-0000">
                                </div>
                            </div>
                            <div class="space-y-2">
                                <label class="mono-label">Message*</label>
                                <textarea class="w-full p-4 rounded-2xl bg-surface border border-border focus:border-accent outline-none transition-colors min-h-[150px]" placeholder="How can we help you?"></textarea>
                            </div>
                            <button type="button" class="btn-primary w-full py-5 text-lg">Send Message</button>
                        </form>
                    </div>
                    
                    <div class="space-y-12">
                        <div>
                            <h2 class="text-3xl font-bold text-ink mb-4">Support</h2>
                            <p class="text-lg text-description mb-4">Need help? Our team’s here 24/7 to assist you.</p>
                            <a href="mailto:support@kodegeartech.com" class="text-xl font-bold text-secondary hover:underline">support@kodegeartech.com</a>
                        </div>
                        <div>
                            <h2 class="text-3xl font-bold text-ink mb-4">Sales</h2>
                            <p class="text-lg text-description mb-4">Interested in Partnering? Let’s talk pricing and solutions.</p>
                            <a href="mailto:sales@kodegeartech.com" class="text-xl font-bold text-secondary hover:underline">sales@kodegeartech.com</a>
                        </div>
                        <div class="p-10 rounded-[3rem] bg-accent/5 border border-accent/10">
                            <h3 class="text-xl font-bold text-ink mb-4">Questions, feedback, or support?</h3>
                            <p class="text-description">Our team’s just a message away. We usually respond within 24 hours.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `
};

window.navigateTo = function(pageId) {
    const content = document.getElementById('content');
    
    // Cleanup existing Lottie animations
    lottie.destroy();
    
    // Fade out
    content.classList.add('opacity-0');
    content.classList.add('-translate-y-2');
    
    setTimeout(() => {
        content.innerHTML = pages[pageId] || pages.home;
        if (window.lucide) {
            window.lucide.createIcons();
        }

        // Initialize Lottie if on home page
        if (pageId === 'home') {
            const container = document.getElementById('lottie-container');
            if (container) {
                lottie.loadAnimation({
                    container: container,
                    renderer: 'svg',
                    loop: true,
                    autoplay: true,
                    path: '/lottie/animated-chart.json'
                });
            }
        }
        
        // Update active link
        document.querySelectorAll('.nav-link').forEach(link => {
            if (link.dataset.page === pageId) {
                link.classList.add('text-secondary');
                link.classList.remove('text-description');
                link.classList.remove('hover:text-secondary');
            } else {
                link.classList.add('text-description');
                link.classList.remove('text-secondary');
                link.classList.add('hover:text-secondary');
            }
        });

        // Mobile menu active links
        document.querySelectorAll('#mobile-menu button').forEach(link => {
            if (link.dataset.page === pageId) {
                link.classList.add('text-secondary');
                link.classList.remove('text-description');
            } else {
                link.classList.remove('text-secondary');
                link.classList.add('text-description');
            }
        });

        // Scroll to top
        window.scrollTo(0, 0);
        
        // Fade in
        content.classList.remove('opacity-0');
        content.classList.remove('-translate-y-2');
    }, 300);

    // Close mobile menu if open
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.classList.add('hidden');
    mobileMenu.style.maxHeight = '0';
}

// Mobile menu toggle
document.getElementById('mobile-menu-button').addEventListener('click', () => {
    const mobileMenu = document.getElementById('mobile-menu');
    const isHidden = mobileMenu.classList.contains('hidden');
    
    if (isHidden) {
        mobileMenu.classList.remove('hidden');
        mobileMenu.style.maxHeight = mobileMenu.scrollHeight + 'px';
    } else {
        mobileMenu.style.maxHeight = '0';
        setTimeout(() => {
            mobileMenu.classList.add('hidden');
        }, 300);
    }
});

// Initial load
document.addEventListener('DOMContentLoaded', () => {
    window.navigateTo('home');
});
