import SideNav from '@/app/ui/dashboard/sidenav';
 ///it means suppose we are in the dashboard and dashboard will be the children which may contrain react properties and we are passing the children to the layout component which will be rendered in the main content area of the dashboard. The layout component is responsible for rendering the side navigation and the main content area where the children will be displayed.
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <div className="w-full flex-none md:w-64">
        <SideNav />
      </div>
      <div className="grow p-6 md:overflow-y-auto md:p-12">{children}</div>
    </div>
  );
}