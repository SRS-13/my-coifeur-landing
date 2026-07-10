"use client";

export default function LayoutClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LayoutInner>{children}</LayoutInner>;
}

function LayoutInner({ children }: { children: React.ReactNode }) {
  return (
    <div dir="rtl" className="font-arabic">
      <div>{children}</div>
    </div>
  );
}
