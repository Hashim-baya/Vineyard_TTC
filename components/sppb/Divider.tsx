/** SP Page Builder divider: 100px × 1px #ccc line, 10px above and 30px below, left or centred. */
export function Divider({ center = false }: { center?: boolean }) {
  return (
    <div className={`sppb-divider-wrap ${center ? "center" : ""}`}>
      <span className="sppb-divider" />
    </div>
  );
}
