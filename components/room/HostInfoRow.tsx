"use client";

type HostInfoRowProps = {
  hostName: string;
  hostYears: number;
};

export const HostInfoRow = ({ hostName, hostYears }: HostInfoRowProps) => {
  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-neutral-900 text-lg font-bold text-white">
          {hostName.charAt(0)}
        </div>
        <div>
          <p className="text-base font-bold text-neutral-900">Anfitrion: {hostName}</p>
          <p className="text-sm text-neutral-600">{hostYears} años como anfitrion</p>
        </div>
      </div>
      <span className="w-fit rounded-full border border-neutral-300 px-3 py-1 text-xs font-semibold text-neutral-600">Perfil verificado</span>
    </div>
  );
};
