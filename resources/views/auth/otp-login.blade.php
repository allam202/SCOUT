<x-layouts.public title="تسجيل الدخول برمز واتساب OTP" :dark="true">
    <x-glass.lamp-login :groupName="$groupName" :startLit="true">
        <div class="space-y-4">
            <div class="panel-head">
                <span class="eyebrow">UMMAH Studio · الدخول الآمن</span>
                <span class="live" aria-hidden="true"><i></i>WhatsApp OTP</span>
            </div>

            <h1>الدخول السريع عبر واتساب<span>بدون الحاجة لكلمة المرور</span></h1>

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

            {{-- Step 1: Request OTP --}}
            <form method="POST" action="{{ route('login.otp.send') }}" class="space-y-3">
                @csrf
                <div class="field">
                    <label class="field-label" for="otp-send-id">البريد الإلكتروني أو رقم الواتساب المسجل</label>
                    <div class="field-box">
                        <input id="otp-send-id" type="text" name="identifier" value="{{ old('identifier', session('otp_identifier')) }}" placeholder="leader@ummah.org أو 010..." required>
                    </div>
                </div>
                <button type="submit" class="submit">
                    <span>إرسال رمز الدخول عبر واتساب</span>
                </button>
            </form>

            {{-- Step 2: Verify OTP & Login --}}
            <form method="POST" action="{{ route('login.otp.verify') }}" class="space-y-3 pt-4 border-t border-white/10">
                @csrf
                <div class="field">
                    <label class="field-label" for="otp-ver-id">البريد أو الجوال</label>
                    <div class="field-box">
                        <input id="otp-ver-id" type="text" name="identifier" value="{{ old('identifier', session('otp_identifier')) }}" required>
                    </div>
                </div>
                <div class="field">
                    <label class="field-label" for="otp-ver-code">رمز التحقق (OTP)</label>
                    <div class="field-box">
                        <input id="otp-ver-code" type="text" name="otp_code" placeholder="123456" class="mono-id" required>
                    </div>
                </div>
                <button type="submit" class="submit">
                    <span>تأكيد الرمز والدخول للبوابة</span>
                </button>
            </form>

            <div class="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <a href="{{ route('login') }}" class="link">الدخول بكلمة المرور</a>
                <a href="{{ route('password.request') }}" class="link">نسيت كلمة المرور؟</a>
            </div>
        </div>
    </x-glass.lamp-login>
</x-layouts.public>
