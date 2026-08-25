import Header from "@/components/Headers/Header";

function RootGroupLayaout({ children }) {
  return (
    <div className="mx-auto max-w-7xl">
      <Header />
      <div className="">{children}</div>
    </div>
  );
}

export default RootGroupLayaout;
