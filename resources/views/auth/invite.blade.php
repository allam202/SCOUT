<x-layouts.public title="تفعيل دعوة الحساب" :dark="true">
    <x-glass.lamp-login :startLit="true">
        @if($expired)
            <div class="space-y-4 text-center">
                <span class="live">الدعوة غير صالحة</span>
                <h1>انتهت صلاحية رابط الدعوة<span>يرجى طلب رابط جديد</span></h1>
                <p class="text-xs text-white/70">تم استخدام رابط الدعوة مسبقاً أو انتهت مدته. يرجى التواصل مع إدارة المجموعة.</p>
                <a href="{{ route('login') }}" class="submit">العودة لتسجيل الدخول</a>
            </div>
        @else
            <form method="POST" action="{{ route('invite.accept', $token) }}" class="space-y-4">
                @csrf
                <div class="panel-head">
                    <span class="eyebrow">UMMAH Studio · تفعيل الدعوة</span>
                    <span class="live"><i></i>نشط</span>
                </div>
                <h1>تفعيل حسابك الجديد<span>{{ $invitation->email }}</span></h1>
                @if($errors->any())
                    <div class="p-3 rounded-2xl bg-red-500/20 border border-red-400/45 text-xs text-red-100">{{ $errors->first() }}</div>
                @endif
                <div class="field">
                    <label class="field-label">الاسم الكامل</label>
                    <div class="field-box"><input type="text" name="name" value="{{ old('name') }}" required></div>
                </div>
                <div class="field">
                    <label class="field-label">رقم الواتساب (لاستلام الترحيب وتنبيهات البوابة وOTP)</label>
                    <div class="field-box"><input type="text" name="phone" value="{{ old('phone', $invitation->phone) }}" placeholder="مثال: 01012345678"></div>
                </div>
                <div class="field">
                    <label class="field-label">كلمة المرور الجديدة</label>
                    <div class="field-box"><input type="password" name="password" required></div>
                </div>
                <div class="field">
                    <label class="field-label">تأكيد كلمة المرور</label>
                    <div class="field-box"><input type="password" name="password_confirmation" required></div>
                </div>
                <button type="submit" class="submit">تفعيل والدخول الآن</button>
            </form>
        @endif
    </x-glass.lamp-login>
</x-layouts.public>
