type NotificationItemProps = {
  title: string;
  description: string;
  time: string;
};

export default function NotificationItem({
  title,
  description,
  time,
}: NotificationItemProps) {
  return (
    <div className="notification-item">
      <div>
        <h4 className="notification-title">{title}</h4>
        <p className="notification-desc">{description}</p>
      </div>

      <span className="notification-time">{time}</span>
    </div>
  );
}