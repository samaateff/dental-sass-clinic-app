# Dental Mock API (للتدريب)

## التشغيل
```bash
npm install
npm start
```
السيرفر على http://localhost:4000 (البيانات في الذاكرة وبتتصفّر لما توقفيه).

## Postman
Import لملف `Dental-Mock-API.postman_collection.json`، وبعدين شغلي "Login as Admin" الأول (بيحفظ الـ tokens لوحده).

## الحسابات
| Email | Password | Role |
|---|---|---|
| admin@clinic.com | Admin123 | admin |
| doctor@clinic.com | Doctor123 | doctor |
| reception@clinic.com | Reception123 | receptionist |

## الصلاحيات
- حذف مريض: admin بس (غيره 403)
- حذف موعد: admin و doctor
- الباقي: أي مستخدم مسجل

## Status codes
200 نجاح | 201 اتعمل | 204 اتمسح | 400 بيانات ناقصة | 401 مفيش token/منتهي/غلط | 403 مش مسموحلك | 404 مش موجود | 422 validation فشل
