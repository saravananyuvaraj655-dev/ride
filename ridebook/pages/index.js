import dynamic from "next/dynamic";

const RiderDashboard = dynamic(
  () => import("./components/RiderDashboard"),
  { ssr: false }
);

export default function Home() {

 <RiderDashboard/>

}