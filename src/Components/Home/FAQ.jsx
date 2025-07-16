import React from "react";

const FAQ = () => {
  return (
    <div>
      <h2 className="text-center text-2xl font-bold text-black mb-8 mt-8">
        FAQ
      </h2>

      <div>
        <div className="collapse collapse-plus bg-green-300 text-black border border-base-300">

          <input type="radio" name="my-accordion-3" defaultChecked />
          <div className="collapse-title font-semibold">
          How do I know if a property is verified?
          </div>
          <div className="collapse-content text-sm  bg-green-300 text-black">
           Verified properties are approved by our admin team and marked with a green check.
          </div>
        </div>
        <div className="collapse collapse-plus  bg-green-300 text-black border border-base-300">
          <input type="radio" name="my-accordion-3" />
          <div className="collapse-title font-semibold  bg-green-300 text-black">
           Can I schedule a property visit online?
          </div>
          <div className="collapse-content text-sm  bg-green-300 text-black">
           Yes, once logged in, you find the location and visit the property .
          </div>
        </div>
        <div className="collapse collapse-plus  bg-green-300 text-black border border-base-300">
          <input type="radio" name="my-accordion-3" />
          <div className="collapse-title font-semibold  bg-green-300 text-black">
           What does it mean when an agent is marked as ‘fraud
          </div>
          <div className="collapse-content text-sm  bg-green-300 text-black">
            Go to "My Account" settings and select "Edit Profile" to make
            changes.
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
