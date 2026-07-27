"use client";

import QRCode from "react-qr-code";

interface Props {
  certificateId: string;
}

export default function QRCodeBox({
  certificateId,
}: Props) {
  return (
    <div className="text-center">

      <QRCode
        value={`http://localhost:3000/verify/${certificateId}`}
        size={120}
      />

      <p className="mt-3 text-sm">
        Verify Certificate
      </p>

    </div>
  );
}