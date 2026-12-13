<x-layouts.public title="استعادة كلمة المرور عبر واتساب" :dark="true">
    <x-glass.lamp-login :groupName="$groupName" :startLit="true">
        <div class="space-y-4">
            <div class="panel-head">
                <span class="eyebrow">UMMAH Studio · استعادة الحساب</span>
                <span class="live" aria-hidden="true"><i></i>WhatsCRM OTP</span>
            </div>

            <h1>نسيت كلمة المرور؟<span>استلم رمز التحقق عبر واتساب</span></h1>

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

            {{-- Step 1: Send Reset OTP via WhatsCRM --}}
            <form method="POST" action="{{ route('password.otp.send') }}" class="space-y-3">
                @csrf
                <div class="field">
                    <label class="field-label" for="fp-identifier">البريد الإلكتروني أو رقم الواتساب</label>
                    <div class="field-box">
                        <input id="fp-identifier" type="text" name="identifier" value="{{ old('identifier', session('otp_identifier')) }}" placeholder="leader@ummah.org أو 010..." required>
                    </div>
                </div>
                <button type="submit" class="submit">
                    <span>إرسال رمز الاستعادة عبر واتساب</span>
                </button>
            </form>

            {{-- Step 2: Verify OTP & Save New Password --}}
            <form method="POST" action="{{ route('password.otp.reset') }}" class="space-y-3 pt-4 border-t border-white/10">
                @csrf
                <div class="field">
                    <label class="field-label" for="fp-reset-id">البريد أو الجوال</label>
                    <div class="field-box">
                        <input id="fp-reset-id" type="text" name="identifier" value="{{ old('identifier', session('otp_identifier')) }}" required>
                    </div>
                </div>
                <div class="field">
                    <label class="field-label" for="fp-otp">رمز التحقق المكون من 6 أرقام (OTP)</label>
                    <div class="field-box">
                        <input id="fp-otp" type="text" name="otp_code" placeholder="123456" class="mono-id" required>
                    </div>
                </div>
                <div class="field">
                    <label class="field-label" for="fp-pass">كلمة المرور الجديدة</label>
                    <div class="field-box">
                        <input id="fp-pass" type="password" name="password" placeholder="8 أحرف على الأقل" required>
                    </div>
                </div>
                <div class="field">
                    <label class="field-label" for="fp-pass-c">تأكيد كلمة المرور الجديدة</label>
                    <div class="field-box">
                        <input id="fp-pass-c" type="password" name="password_confirmation" required>
                    </div>
                </div>
                <button type="submit" class="submit">
                    <span>تعيين كلمة المرور الجديدة</span>
                </button>
            </form>

            <div class="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <a href="{{ route('login') }}" class="link">العودة لتسجيل الدخول</a>
                <a href="{{ route('login.otp.show') }}" class="link">الدخول السريع بـ OTP</a>
            </div>
        </div>
    </x-glass.lamp-login>
</x-layouts.public>
