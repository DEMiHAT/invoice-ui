export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <div className="container py-4">
            {children}
        </div>
    );
}
