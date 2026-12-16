import Button from "../ui/Button";

export default function BookingSuccess({
  reference,
  onNewBooking,
}) {
  return (
    <div className="rounded-xl bg-ice p-6 text-center" role="status">
      <div className="mb-4 text-4xl">✓</div>

      <h3 className="text-xl font-extrabold text-brand">
        تم إرسال طلب الحجز بنجاح!
      </h3>

      <p className="my-3 text-slate-600">
        طلبك قيد المراجعة وبانتظار تأكيد الإدارة، سنتواصل معك
        لتأكيد الموعد.
      </p>

      <p className="my-3 font-bold">
        رقم الطلب: <bdi>{reference.slice(0, 8)}</bdi>
      </p>

      <Button
        variant="primary"
        shape="rounded"
        type="button"
        onClick={onNewBooking}
      >
        حجز جديد
      </Button>
    </div>
  );
}