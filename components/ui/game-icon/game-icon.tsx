import Image from 'next/image';

type GameIconProps = {
    className?: string;
};

export function GameIcon({ className = 'h-16 w-16' }: GameIconProps) {
    return <Image src="/game-icon.png" alt="" width={96} height={96} className={className} />;
}
