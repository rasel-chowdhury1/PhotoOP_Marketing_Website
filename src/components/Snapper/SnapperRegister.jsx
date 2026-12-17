import Link from "next/link";
import React from "react";
import Container from "../ui/Container";

const SnapperRegister = () => {
  return (
    <section className="bg-secondary-color py-14 sm:py-20 text-base-color">
      <Container>
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="section-title">Snapper Registration</h2>
            <p className="mt-4 max-w-[55ch] text-base sm:text-lg leading-relaxed">
              If you&apos;re interested in becoming a Snapper, please register
              here by clicking Register Now button!
            </p>
          </div>
          <Link href="/register" className="btn-light shrink-0 px-8 py-4 text-lg">
            Register Now
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default SnapperRegister;
