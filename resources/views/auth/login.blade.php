<x-layouts.public title="تسجيل الدخول" :dark="true">
    <x-glass.lamp-login :groupName="$groupName" :startLit="true">
        <div class="space-y-4">
            <div class="panel-head">
                <span class="mark" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M7.6 3.2h8.8l1.9 7.4H5.7Z" fill="currentColor"/>
                        <path d="M12 10.6v4.6M12 15.2l-3.9 5.6M12 15.2l3.9 5.6M12 15.2v4.2"/>
                        <path d="M14.4 10.6v2.6" stroke-width="1" stroke-dasharray="0 1.3"/>
                        <circle cx="14.4" cy="14.1" r="0.9" fill="currentColor"/>
                    </svg>
                </span>
                <span class="eyebrow">UMMAH Studio · {{ $groupName }}</span>
                <span class="live" aria-hidden="true"><i></i>نشط</span>
            </div>

            <h1>مرحباً بعودتك<span>أضِئ بوابتك الكشفية</span></h1>

            @if(session('status'))
                <div class="p-3 rounded-2xl bg-emerald-500/20 border border-emerald-400/45 text-xs text-emerald-100">
                    {{ session('status') }}
                </div>
            @endif

            @if($errors->any())
                <div class="p-3 rounded-2xl bg-red-500/20 border border-red-400/45 text-xs text-red-100">
                    {{ $errors->first() }}
                </div>
            @endif

            <form method="POST" action="{{ route('login.attempt') }}" class="space-y-4" novalidate>
                @csrf

                <div class="field">
                    <label class="field-label" for="lamp-email">البريد الإلكتروني</label>
                    <div class="field-box">
                        <span class="field-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="3" y="5.5" width="18" height="13" rx="3"/>
                                <path d="M3.8 7.4 12 13l8.2-5.6"/>
                            </svg>
                        </span>
                        <input id="lamp-email" type="email" name="email" value="{{ old('email') }}" placeholder="leader@ummah.org" required autofocus autocomplete="email">
                    </div>
                </div>

                <div class="field">
                    <label class="field-label" for="lamp-password">كلمة المرور</label>
                    <div class="field-box">
                        <span class="field-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                                <rect x="4.5" y="10.5" width="15" height="9.5" rx="2.6"/>
                                <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>
                                <path d="M12 14.4v2"/>
                            </svg>
                        </span>
                        <input id="lamp-password" type="password" name="password" placeholder="أدخل كلمة المرور" required autocomplete="current-password">
                        <button type="button" class="peek" data-password-peek aria-label="إظهار أو إخفاء كلمة المرور">
                            <svg data-eye-show viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/>
                                <circle cx="12" cy="12" r="3"/>
                            </svg>
                            <svg data-eye-hide hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M9.9 5.8A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.6 3.4M6.4 7.3C3.9 9 2.5 12 2.5 12S6 18.5 12 18.5c1.6 0 3-.4 4.3-1.1"/>
                                <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M3.5 3.5l17 17"/>
                            </svg>
                        </button>
                    </div>
                    <span class="text-xs text-amber-200/85" data-caps-hint hidden>تنبيه: زر الأحرف الكبيرة (Caps Lock) مفعّل</span>
                </div>

                <div class="flex items-center justify-between flex-wrap gap-2 text-xs">
                    <label class="switch">
                        <input type="checkbox" name="remember" value="1" role="switch">
                        <span class="switch-track" aria-hidden="true"><span class="switch-thumb"></span></span>
                        <span>تذكر جلسة هذا الجهاز</span>
                    </label>
                    <a href="{{ route('password.request') }}" class="link">نسيت كلمة المرور؟</a>
                </div>

                <button type="submit" class="submit">
                    <span>تسجيل الدخول إلى البوابة</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M19 12H5.5M11 6.5 5.5 12 11 17.5"/>
                    </svg>
                </button>
            </form>

            <div class="pt-4 border-t border-white/10 flex items-center justify-between flex-wrap gap-2 text-xs">
                <a href="{{ route('login.otp.show') }}" class="link">الدخول برمز واتساب (OTP)</a>
                @if($features->isEnabled('M01'))
                    <a href="{{ route('public.join') }}" class="link">تقديم طلب انضمام</a>
                @endif
                @if($features->isEnabled('M34'))
                    <a href="{{ route('public.verify-certificate') }}" class="link">التحقق من شهادة</a>
                @endif
                @if($features->isEnabled('M37'))
                    <a href="{{ route('public.home') }}" class="link">الموقع التعريفي</a>
                @endif
            </div>
        </div>
    </x-glass.lamp-login>
</x-layouts.public>
