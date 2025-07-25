import Header from "@/components/landing/Header";
import EventList from "@/components/landing/EventList";
import { Suspense } from "react";
import Loading from "@/components/Loading";

export default function Home({ searchParams: { search } }) {
  return (
    <section className="container">
      <Header />
      <Suspense key={search} fallback={<Loading />}>
        <EventList search={search}/>
      </Suspense>
    </section>
  );
}
