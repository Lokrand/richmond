import DataRain from '@/components/ui/data-rain';

export default function NeurocatsPage() {
    return (
        <div className="relative isolate left-1/2 w-screen -translate-x-1/2 min-h-[calc(100svh-4rem)] overflow-hidden text-white">
            <DataRain />
            <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col items-center justify-center px-6 py-20 text-center">
                <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Нейрокоты</h1>
            </div>
        </div>
    );
}
