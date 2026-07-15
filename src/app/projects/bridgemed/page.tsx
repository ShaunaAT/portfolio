import SlideShow from "@/app/components/slideshow";

const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function BridgeMedAI() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <div className="flex items-center gap-4 mb-6">
        <img
          src="/portfolio/new-bridgemed-icon.png" 
          alt="bridgemed icon"
          className="w-12 h-12 rounded-full border-2 border-stroke object-contain bg-background"
        />
        <h1 className="text-4xl font-bold text-headline">BridgeMedAI</h1>
      </div>
      <p className="text-lg leading-relaxed mb-8">
        <strong className="text-headline">Hackathon Project - First Place, 2025 Synapsis Biohackathon</strong> 
      </p>

      <p className="text-lg leading-relaxed mb-6">
        <strong>Problem:</strong> Develop AI-driven or decentralized approaches 
        to improve patient recruitment for clinical trials, particularly for rare 
        diseases and personalized medicine.
      </p>

      <p className="text-lg leading-relaxed mb-6">
        <strong>Our Proposal:</strong> Emily, a 24 year old student from Ottawa, has been 
        struggling with strange worsening symptoms. She spends months bouncing between doctors 
        and clinics without diagnosis, before finally seeking specialized care at a new hospital 
        in Toronto. The appointment starts off promising, but quickly more problems arise for 
        Emily. Her new doctor suspects that she is suffering from a rare disease but needs her 
        full medical history to confirm and prevent misdiagnosis. With her records scattered 
        across multiple hospital and clinic storage systems, Emily spends weeks tracking down 
        missing files. Some paper copies are even lost completely, forcing her to redo tests just 
        to replace results which should have been available. Between the delays, duplicate 
        procedures, and back-and-forth communication, it takes almost three more months before 
        Emily has everything she needs. At her next appointment, she finds out that there is a 
        promising treatment for her disease, but it hasn&apos;t progressed past clinical trials. 
        And because too few participants have enrolled, the trials haven&apos;t moved forward 
        either, leaving Emily and others like her without real options. The worst part? There 
        are likely patients out there who would qualify but hospitals and research teams lack 
        the ability to easily identify and connect them, stalling progress. If the right 
        patients had been matched sooner, this treatment could be further along. Outdated 
        data systems and disconnected records have left both patients and researchers waiting.

      </p>

      <p className="text-lg leading-relaxed mb-6">
        That&apos;s where BridgeMed AI comes in.

      </p>

      <p className="text-lg leading-relaxed mb-6">
        BridgeMed is a secure, AI-powered health platform designed to break down barriers in 
        global collaboration by integrating fragmented medical records across hospitals, 
        clinics, and research institutions while navigating the complexities of regional privacy 
        standards for protected health information (PHI). It acts as a centralized hub where 
        patients can access their full medical history, while AI-driven semantic matching connects 
        them with relevant clinical trials and specialists. Unlike traditional electronic medical 
        record (EMR) systems, BridgeMed is vendor agnostic and works across different regions 
        and systems, ensuring seamless, patient-controlled data sharing for faster and more 
        transparent diagnoses and treatment.

      </p>

      <p className="text-lg leading-relaxed mb-6">
        Healthcare data is currently fragmented and <a
          href="https://www.cfp.ca/content/60/4/392"
          target="_blank"
          rel="noopener noreferrer"
          className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
        >
          siloed
        </a> with some records scattered across different (EMR) systems and others existing only 
        as paper files. Hospitals, labs and clinics use different software systems like <a
          href="https://www.definitivehc.com/blog/top-canadian-hospitals-ehr-vendors"
          target="_blank"
          rel="noopener noreferrer"
          className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
        >
          Epic, Cerner, Meditech and others
        </a> which 
        closely guard proprietary approaches, leading to fragmented patient information 
        which is difficult to collate. These systems technically implement data sharing 
        standards such as Health Level Seven (HL7) and Fast Healthcare Interoperability 
        Resources (FHIR), but the quality of implementations and consistency of 
        adoption vary dramatically. The <a
          href="https://www.ejbi.org/scholarly-articles/interoperable-ehr-systems--challenges-standards-and-solutions.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
        >
          lack of interoperability
        </a> prevents access to full patient histories and can lead 
        to negative patient impacts like duplicated tests and treatment delays. 

      </p>

      <p className="text-lg leading-relaxed mb-6">
        For hospitals, BridgeMed would act as an additional intelligent layer on top of 
        existing EMR systems, reducing administrative friction. It would leverage advanced 
        AI to create structured insights from a variety of health data, including 
        unstructured records like scanned PDFs and handwritten prescriptions. After ingestion, 
        the data is fed to a pipeline consisting of two main phases. In the first phase, 
        natural language processing (NLP) and named entity recognition (NER) are used to 
        identify and extract key medical concepts even when phrased inconsistently across 
        records. This allows for different phrasings and shorthand to be standardized. For 
        example, mentions of &quot;SOB&quot; and &quot;shortness of breath&quot; may be 
        standardized as &quot;dyspnea&quot;. The second phase incorporates <a
          href="https://www.jmir.org/2024/1/e56614"
          target="_blank"
          rel="noopener noreferrer"
          className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
        >
          large language models
        </a> enhanced with 
        retrieval augmented generation (RAG) and trained on clinical and biomedical datasets. 
        This means that the LLMs are not only relying on the immediate text, but also pulling 
        in external clinical knowledge to interpret context and semantically link terms like 
        &quot;IPF&quot;, &quot;interstitial fibrosis&quot;, and &quot;lung scarring&quot; to the same 
        underlying condition: Idiopathic Pulmonary Fibrosis. Extracting standardized clinical 
        insights from these unstructured texts would highlight signals that may otherwise be 
        missed, enabling heightened determination of patient eligibility for clinical trials. 

      </p>

      <p className="text-lg leading-relaxed mb-6">
        For patients, BridgeMed would offer improved transparency in medical care and access 
        to their medical records. Following secure ID verification, it would provide patients 
        with a centralized portal to fetch existing health records, forward documents to new 
        clinics, and opt in for clinical trial matching. Trial matching relies only on 
        completely anonymized patient data where only match scores and statistical summaries 
        are shown to researchers. A multi-step consent approach gives patients full control 
        over the sharing of their health data, with explicit consent required to connect, 
        share records, or join a trial. 

      </p>

      <p className="text-lg leading-relaxed mb-6">
        For researchers, BridgeMed widens the net of suitable trial participants, which is 
        especially critical for rare diseases where the pool of candidates is already small. 
        With BridgeMed, researchers could search globally for participants. To preserve patient 
        privacy and comply with local privacy regulations, searches are run using federated 
        queries in regional nodes that adhere to applicable standards. Raw patient data never 
        leaves its country/region of origin without explicit patient consent. Instead, the 
        search query is sent to a regional node (i.e. for the EU, UK, Canada) which stores 
        patient data in accordance with applicable privacy laws, and the search is run locally. 
        Once the search is complete, the node responds only with aggregated and anonymized 
        results. For example, a researcher in Canada may learn that 17 patients in the EU match 
        their search criteria without ever seeing any patient data.


      </p>

      <p className="text-lg leading-relaxed mb-6">
        With BridgeMed, Emily can access all of her medical files, use her portal to view results, 
        scans and forms, access and search her data, and consent to live matching for relevant 
        clinical trials. After opting in for clinical trial matching, Emily receives a request 
        to connect from researchers in Germany developing a clinical trial to treat her illness. 
        She consents to share relevant documents and scans, and her eligibility is confirmed by 
        the researchers. After providing her written consent, she is officially a trial 
        participant. Through this trial, Emily undergoes treatment and makes a full recovery. 
        With successful outcomes from her and other matched patients, the treatment is approved, 
        making it available to others in need, faster and more effectively than ever before.

      </p>

      <p className="text-lg leading-relaxed mb-6">
        <strong>Considerations: </strong> We acknowledge that there are several challenges 
        which would be roadblocks in the implementation of our solution. Firstly, existing 
        EMR systems may be hesitant to allow complete access to their systems and messy data 
        standards may pose a technical challenge. However, BridgeMed could still be integrated 
        using hospital-approved interfaces such as HL7 messages and partial FHIR endpoints. 
        Secondly, who would pay for it? One of our core tenets in proposing BridgeMed was the 
        belief that patients have the right to access their own health data, so we would never 
        put the cost of BridgeMed on patients directly. A possible approach would be to charge 
        researchers and hospitals for their use, but this bleeds into challenge number three. 
        How do we enroll client hospitals? Hospitals may have little incentive to alter their 
        existing practices so we would need to find and partner with healthcare institutions 
        that see the value in data unification and interoperability. 

      </p>

      <SlideShow
        images={[
            "/portfolio/bridgemed/slides/BRIDGEMED_1.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_2.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_3.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_4.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_5.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_6.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_7.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_8.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_9.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_10.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_11.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_12.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_13.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_14.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_15.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_16.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_17.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_18.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_19.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_20.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_21.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_22.png",
            "/portfolio/bridgemed/slides/BRIDGEMED_23.png"
        ]}
      />

      
    </main>
  );
}