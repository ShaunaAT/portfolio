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
        <strong>Approach:</strong> Healthcare data is currently fragmented and {' '}
        <a
          href="https://www.cfp.ca/content/60/4/392"
          target="_blank"
          rel="noopener noreferrer"
          className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
        >
          siloed
        </a> 
        {' '} with some records scattered across different electronic medical record (EMR) 
        systems and others existing only as paper files. Hospitals, labs and clinics 
        use different software systems like {' '}
        <a
          href="https://www.definitivehc.com/blog/top-canadian-hospitals-ehr-vendors"
          target="_blank"
          rel="noopener noreferrer"
          className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
        >
          Epic, Cerner, Meditech and others
        </a> 
        {' '} which 
        closely guard proprietary approaches, leading to fragmented patient information 
        which is difficult to collate. These systems technically implement data sharing 
        standards such as Health Level Seven (HL7) and Fast Healthcare Interoperability 
        Resources (FHIR), but implementations and consistency vary dramatically. The {' '} 
        <a
          href="https://www.ejbi.org/scholarly-articles/interoperable-ehr-systems--challenges-standards-and-solutions.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
        >
          lack of interoperability
        </a> 
        {' '} prevents access to full patient histories and can lead 
        to negative patient impacts like duplicated tests and treatment delays. 

      </p>

      <p className="text-lg leading-relaxed mb-6">
        To address these problems, we proposed BridgeMed AI, which is an AI powered health 
        platform that would integrate medical records across hospitals, clinics and research 
        institutions while preserving privacy standards. BridgeMed would act as a 
        centralized hub allowing patients to easily access their own data, and enable 
        AI-driven semantic matching for clinical trials. 

      </p>

      <p className="text-lg leading-relaxed mb-6">
        For hospitals, BridgeMed would act as an additional intelligent layer on top of 
        existing EMR systems, reducing administrative friction. It would leverage advanced 
        AI to create structured insights from a variety of health data, including 
        unstructured records like scanned PDFs, handwritten prescriptions. After ingestion, 
        the data is fed to a pipeline consisting of two main phases. In the first phase, 
        natural language processing (NLP) and named entity recognition (NER) are used to 
        identify and extract key medical concepts even when phrased inconsistently across 
        records. The second phase incorporates {' '}
        <a
          href="https://www.jmir.org/2024/1/e56614"
          target="_blank"
          rel="noopener noreferrer"
          className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
        >
          large language models
        </a> 
        {' '} enhanced with 
        retrieval augmented generation (RAG) and trained on clinical and biomedical datasets 
        to pull external clinical knowledge to interpret context and semantically link related 
        terms. Extracting standardized clinical insights from these unstructured texts would 
        highlight signals that may otherwise be missed, enabling heightened determination of 
        patient eligibility for clinical trials. 

      </p>

      <p className="text-lg leading-relaxed mb-6">
        For patients, BridgeMed would offer improved transparency in medical care and access 
        to their medical records. Following secure ID verification, it would provide patients 
        with a centralized portal to fetch existing health records, forward documents to new 
        clinics, and opt in for clinical trial matching. Trial matching relies only on 
        completely anonymized patient data where only match scores and standardized features 
        are shown to researchers. A multi-step consent approach gives patients full control 
        over the sharing of their health data, with explicit consent required to connect, 
        share records, or join a trial. 

      </p>

      <p className="text-lg leading-relaxed mb-6">
        For researchers, BridgeMed widens the net of suitable trial participants, which is 
        especially critical for rare diseases where the pool of candidates is already small. 
        With BridgeMed, researchers could search globally for participants. To preserve 
        patient privacy and comply with local privacy regulations, searches are run using 
        federated queries in regional nodes that adhere to applicable standards. Each node 
        independently and securely runs the search and only returns anonymized summaries. 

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