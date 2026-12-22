import Image from 'next/image';
import { assetPath } from '@/lib/asset-path';

type GameIconProps = {
    className?: string;
};

export function GameIcon({ className = 'h-16 w-16' }: GameIconProps) {
    return (
        <Image
            src={assetPath('/game-icon.png')}
            alt=""
            width={96}
            height={96}
            className={className}
        />
    );
}

export function CardsIcon({ className = 'h-16 w-16' }: GameIconProps) {
    return (
        <Image
            src={assetPath('/tombola-icona-trasparente.png')}
            alt=""
            width={96}
            height={96}
            className={className}
        />
    );
}
