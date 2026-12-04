"use client";

import React, { useState } from "react";
import JobDetailHero, { type RawJobDetail } from "../components/JobDetailHero";
import JobDetailBody from "../components/JobDetailBody";
import JobApplyForm from "../components/JobApplyForm";

const JobDetailPage = () => {
  const [job, setJob] = useState<RawJobDetail | null>(null);

  return (
    <main>
      <JobDetailHero onJobLoaded={setJob} />

      {job && (
        <>
          <JobDetailBody job={job} />
          <JobApplyForm roleTitle={job.jobTitle} jobOpeningId={job._id} />
        </>
      )}
    </main>
  );
};

export default JobDetailPage;