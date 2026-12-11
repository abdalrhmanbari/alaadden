import Button from "../ui/Button";
export default function BookingSuccess({ reference, onNewBooking }) {
  return (
        <div className="rounded-xl bg-ice p-6 text-center" role="status">
          <h3 className="text-xl font-extrabold">وصل طلب حجزك</h3>
          <p className="my-3">
            رقم الطلب <bdi>{reference.slice(0, 8)}</bdi>
          </p>
          <Button
            variant="primary" shape="rounded"
            type="button"
            onClick={onNewBooking}
          >
            حجز جديد
          </Button>
        </div>
  );
}
