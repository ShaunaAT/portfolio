import SlideShow from "@/app/components/slideshow";

export default function Campsite() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-16">
      <div className="flex items-center gap-4 mb-6">
        <img
          src="/portfolio/new-campsite-icon.png"
          alt="campsite icon"
          className="w-12 h-12 rounded-full border-2 border-stroke object-contain bg-background"
        />
        <h1 className="text-4xl font-bold text-headline">Campsite Scan</h1>
      </div>

       <p className="text-lg leading-relaxed mb-4 text-paragraph">
          <strong>Capstone Project</strong> - Supervised by Prof. Christian
          Muise (
           <a
              href="https://mulab.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
            >
              Queen’s MuLab
            </a> 
            )
        </p>

        <p className="text-lg leading-relaxed mb-6">
          <strong>Problem: </strong> Accelerating climate change in Canada has increased the frequency of 
          lightning strikes, a common cause of wildfires, while extreme heat dries
          out the environment. Together, these conditions are making natural 
          ecosystems and adjacent urban areas more vulnerable to forest  
          fires and less resilient in their aftermath. {' '}
          <a
            href="https://climateinstitute.ca/news/fact-sheet-wildfires/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
          >
            2023 marked Canada's most devastating forest fire season on record
          </a>
          , with nearly 16.5 million 
          hectares of land consumed by fire. While natural causes are often to 
          blame, a significant portion of wildfires are the result of human 
          negligence and as such, are entirely preventable. Common forms of 
          negligence include unextinguished campfires, improper disposal of lit 
          cigarettes, and other instances of unattended open flames or 
          smoldering embers. In our capstone project, my teammate and I sought 
          to explore how artificial intelligence might be integrated into 
          campsite management systems to enhance monitoring and enforcement 
          capabilities and reduce the likelihood of camper-induced wildfires.
          
        </p>

        <p className="text-lg leading-relaxed mb-6">
          <strong>Approach: </strong> We proposed the use of a computer vision
          model to detect fire-related hazards in campsites prior to checkout. 
          We envisioned a campsite checkout system which would require campers 
          to scan their campsite using their smartphone. If the scan detected no 
          hazards, they would be provided with an approval receipt, otherwise, 
          the system would prompt them to address identified areas of concern 
          before departing. In accordance with this vision, we focused on 
          lightweight models which are suitable for real-time inference on 
          mobile devices
          
        </p>

        <p className="text-lg leading-relaxed mb-6">
          Based on prior work by {' '}
          <a
            href="https://ieeexplore.ieee.org/document/9671821"
            target="_blank"
            rel="noopener noreferrer"
            className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
          >
            Wesley Lin
          </a>
          {' '} demonstrating the effectiveness of 
          fine-tuning YOLO models for waste detection and management and {' '}
          <a
            href="https://ieeexplore.ieee.org/document/8695482"
            target="_blank"
            rel="noopener noreferrer"
            className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
          >
            Wu and Zhang
          </a> 
          's demonstration of utilizing YOLO models for real-time forest 
          fire detection with smoke classification and dynamic fire area analysis, 
          we decided to focus our approach on a pre-trained YOLOv4-tiny model. 
          This model was pre-trained on the {' '}
          <a
            href="https://cocodataset.org/#home"
            target="_blank"
            rel="noopener noreferrer"
            className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
          >
            COCO
          </a>
          {' '} dataset, which consists of over 
          200,000 images spanning 80 categories of common objects. Using a 
          pre-trained model allowed us to accelerate the initial phase of model 
          training and dedicate more effort to creating and refining our dataset. 
          Thus, our results are directly linked to our dataset enhancements, rather 
          than foundational model training.

        </p>

        <p className="text-lg leading-relaxed mb-8">
          To fine-tune this model, we developed and labeled a custom dataset by 
          scraping approximately 150 images from online sources and taking over 
          500 of our own photographs using a DSLR camera, capturing fire and smoke 
          at various stages and levels of obviousness. I led the dataset development 
          for this project, taking all of the DSLR photographs and performing all of 
          the labeling. We created three versions of the dataset to explore 
          how modifications such as dataset size, augmentation techniques, and 
          labeling strategies would impact model performance.

        </p>

        <p className="text-lg leading-relaxed mb-8">
          V1 served as the baseline for the project, consisting of 616 images in a 
          70-20-10 training, validation, testing split. These images underwent basic 
          preprocessing steps such as auto-orientation and resizing, but no further 
          augmentation was performed.

        </p>

        <p className="text-lg leading-relaxed mb-8">
          V2 expanded the size of the dataset to 1478 images, with the training portion 
          expanded to 87% of the total. Mosaic augmentation, which merges several images 
          into one composite, was introduced to add contextual variability.

        </p>

        <p className="text-lg leading-relaxed mb-8">
          V3 maintained the 1478 image count, preprocessing steps, and mosaic augmentation 
          of V2, but the labeling strategy was altered. While previous versions of the 
          dataset only included labels for areas which indicated a hazard, V3 contained a 
          safety class. Now images could contain both hazardous areas and areas which would 
          be considered completely safe if taken as their own image.

        </p>

        <p className="text-lg leading-relaxed mb-8">
          <strong>Results: </strong> We prioritized two metrics in evaluating model 
          performance, {' '}
          <a
            href="https://www.v7darwin.com/blog/mean-average-precision"
            target="_blank"
            rel="noopener noreferrer"
            className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
          >
            mean Average Precision
          </a>
          {' '} (mAP) and {' '}
          <a
            href="https://www.v7darwin.com/blog/intersection-over-union-guide"
            target="_blank"
            rel="noopener noreferrer"
            className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
          >
            Intersection over Union
          </a>
          {' '} (IoU). 
          mAP represents the average precision across all classes at different recall 
          levels, providing a comprehensive view of model accuracy. A higher mAP score
          indicates higher accuracy. IoU is a sub metric of mAP which measures object 
          localization accuracy by calculating the overlap of the prediction and the 
          ground truth. A higher IoU value indicates higher precision and accuracy.
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-stroke">
                <th className="py-2 pr-4 text-headline font-semibold">Version</th>
                <th className="py-2 pr-4 text-headline font-semibold">Images</th>
                <th className="py-2 pr-4 text-headline font-semibold">mAP</th>
                <th className="py-2 pr-4 text-headline font-semibold">IoU</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-stroke">
                <td className="py-2 pr-4 text-headline">V1</td>
                <td className="py-2 pr-4 text-headline">616</td>
                <td className="py-2 pr-4 text-headline">44.12%</td>
                <td className="py-2 pr-4 text-headline">—</td>
              </tr>
              <tr className="border-b border-stroke">
                <td className="py-2 pr-4 text-headline">V2</td>
                <td className="py-2 pr-4 text-headline">1,478</td>
                <td className="py-2 pr-4 text-headline">55.77%</td>
                <td className="py-2 pr-4 text-headline">38.35%</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 text-headline">V3</td>
                <td className="py-2 pr-4 text-headline">1,478</td>
                <td className="py-2 pr-4 text-headline">52.91%</td>
                <td className="py-2 pr-4 text-headline">35.82%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-lg leading-relaxed mb-8">
          V1 of the dataset showed basic object detection skills with significant 
          room for improvement through dataset augmentation. No IoU was recorded for 
          this version.

        </p>

        <p className="text-lg leading-relaxed mb-8">
          V2's increased mAP suggests that the model benefited from the increase in 
          diversity and quantity of training images, enhancing its ability to generalize. 
          However, the IoU and examination of some sample predictions showed that the bounding 
          boxes were often less tightly bound to objects and did not fully capture the 
          hazard in the image.

        </p>

        <p className="text-lg leading-relaxed mb-8">
          V3's slight reduction in performance from V2 is likely due to the increased 
          complexity from the introduction of dual labeling. The new labeling strategy 
          required that the model label more extensive areas, which can affect IoU 
          measurements significantly, especially if large safe zones are only partially 
          classified while hazards are accurately detected. Example model predictions 
          showed proficiency in tightly bounding identified hazards. Despite the lower 
          score, this suggests that V3 of the dataset may have improved the model's scene 
          interpretation and increased its knowledge of varied real-world scenarios.

        </p>

        <p className="text-lg leading-relaxed mb-8">
          Additionally, we analyzed the computational resources required for inference 
          to determine the suitability of our approach for on-device execution. During 
          testing, our model utilized 1.4GB of 12.7GB system RAM, 0.0 GPU RAM, and 
          26.6GB of 78.2GB disk space for an inference time of 1.8 seconds. Modern 
          smartphones are equipped with sufficient RAM and storage to handle such 
          demands, with flagship Android devices typically offering 8-16GB of RAM, 
          more than enough to run our model smoothly. Further optimizations, such as 
          converting our model to Tensorflow Lite, could improve efficiency for mobile 
          deployment.

        </p>

        <p className="text-lg leading-relaxed mb-8">
          <strong>Reflections: </strong> To further enhance model effectiveness and 
          generalization, it is crucial to address the limitations of our current 
          dataset's scope. The DSLR images were collected from a single location 
          and during one season, so the model's knowledge of diverse environmental 
          conditions is constrained. To mitigate this, further images from a variety 
          of campsites across differing seasons and weather conditions must be collected.

        </p>

        <p className="text-lg leading-relaxed mb-8">
          Additionally, our labeling methods were rather simple, consisting only of 
          labels for "fire", "smoke", and "safe" areas and bounding boxes which created 
          difficulty in clearly and consistently localizing fire and smoke which have 
          fluid shapes and often lack clear boundaries. The "fire" label encompassed 
          various fire indicators including burning flames and smoldering embers. 
          Decomposing the hazardous labels into more specialized types of hazards (such 
          as the rank system used by {' '}   
          <a 
            href="https://www.sciencedirect.com/science/article/pii/S2666017224000518"
            target="_blank"
            rel="noopener noreferrer"
            className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
          >
          Lawrence and de Lemmus
          </a>) may improve performance by 
          offering more clear, distinctive characteristics for individual classes.

        </p>

        <p className="text-lg leading-relaxed mb-8">
          <strong>Further Work: </strong> Our approach has potential to be expanded to 
          broader environmental concerns, such as scanning campsites for garbage or commonly 
          forgotten items. Transforming the dataset into an online, collaborative community 
          platform could be instrumental in the development of an evolving dataset which 
          improves data quality and variety. Such an approach has already been investigated 
          for its effectiveness in {' '}
          <a
            href="https://ieeexplore.ieee.org/abstract/document/10143112?casa_token=BwkbBrpzsXwAAAAA:Mp77KEG-GIRa_SKsDbHh8eg2urB5zQXIwTOnR62a6hiB5U0vww7cdbNxCszt6B58mDehzl_myqJt"
            target="_blank"
            rel="noopener noreferrer"
            className="text-paragraph underline decoration-dotted underline-offset-4 decoration-paragraph/50 hover:text-highlight hover:decoration-highlight transition"
          >
            marine litter monitoring
          </a>
          . Once the dataset has been refined 
          and expanded, we could shift our focus to optimizing the model itself and simulating 
          mobile deployment.
        </p>

      <div className="mb-16">
        <SlideShow
          images={[
            "/portfolio/campsite/slides/campsite_1.png",
            "/portfolio/campsite/slides/campsite_2.png",
            "/portfolio/campsite/slides/campsite_3.png",
            "/portfolio/campsite/slides/campsite_4.png",
            "/portfolio/campsite/slides/campsite_5.png",
            "/portfolio/campsite/slides/campsite_6.png",
            "/portfolio/campsite/slides/campsite_7.png",
            "/portfolio/campsite/slides/campsite_8.png",
            "/portfolio/campsite/slides/campsite_9.png",
            "/portfolio/campsite/slides/campsite_10.png",
            "/portfolio/campsite/slides/campsite_11.png",
          ]}
        />
      </div>
      

      <p className="text-lg leading-relaxed mb-8">
        <strong>References:</strong>
      </p>

      <p className="mb-8">
        <a
          href="https://www.sciencedirect.com/science/article/pii/S2666017224000518"
          target="_blank"
          rel="noopener noreferrer"
          className="text-highlight font-medium hover:opacity-80 transition"
        >
          B.L. Lawrence and E. de Lemmus, "Using computer vision to classify, locate and segment 
          fire behavior in UAS-captured images," Science of Remote Sensing, Volume 10, 2024, doi: 
          10.1016/j.srs.2024.100167.
        </a>
      </p>

      <p className="mb-8">
        <a
          href="https://ieeexplore.ieee.org/document/9671821/citations#citations"
          target="_blank"
          rel="noopener noreferrer"
          className="text-highlight font-medium hover:opacity-80 transition"
        >
          W. Lin, "YOLO-Green: A Real-Time Classification and Object Detection Model 
          Optimized for Waste Management," 2021 IEEE International Conference on Big 
          Data (Big Data), Orlando, FL, USA, 2021, pp. 51-57, doi: 
          10.1109/BigData52589.2021.9671821. 

        </a>
      </p>
      
      <p className="mb-8">
        <a
          href="https://ieeexplore.ieee.org/abstract/document/10143112?casa_token=BwkbBrpzsXwAAAAA:Mp77KEG-GIRa_SKsDbHh8eg2urB5zQXIwTOnR62a6hiB5U0vww7cdbNxCszt6B58mDehzl_myqJt"
          target="_blank"
          rel="noopener noreferrer"
          className="text-highlight font-medium hover:opacity-80 transition"
        >
          J. Liu, D. Wu, C. C. Hellevik and H. Wang, "PlastOPol: A Collaborative 
          Data-driven Solution for Marine Litter Detection and Monitoring," 2023 
          IEEE International Conference on Industrial Technology (ICIT), Orlando, 
          FL, USA, 2023, pp. 1-6, doi: 10.1109/ICIT58465.2023.10143112.

        </a>
      </p>
      
      <p className="mb-8">
        <a
          href="https://ieeexplore.ieee.org/document/8695482"
          target="_blank"
          rel="noopener noreferrer"
          className="text-highlight font-medium hover:opacity-80 transition"
        >
          S. Wu and L. Zhang, "Using Popular Object Detection Methods for Real Time 
          Forest Fire Detection," 2018 11th International Symposium on Computational 
          Intelligence and Design (ISCID), Hangzhou, China, 2018, pp. 280-284, doi: 
          10.1109/ISCID.2018.00070.
        </a>
      </p>
      

    </main>
  );
}