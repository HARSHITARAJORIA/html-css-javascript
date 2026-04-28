import React from "react";
import "./SectionSeven.css";
import { FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

const SectionSeven = () => {
  return (
    <section className="section-seven">

      {/* Top Disclaimer */}
      <div className="disclaimer">
        <p>
          *Valid thru 04/28/2026. Consumer pays applicable sales tax. Available while supplies last. Offer good at participating 7-Eleven/Speedway stores.
        </p>
        <p>
          **Valid thru 12/31/26. Applicable for new 7NOW® customers, on products from 7-Eleven only, with minimum $7 basket. Offer cannot be combined with any other basket discounts. 7-Eleven reserves the right to cancel or modify at any time. Consumer will pay taxes and applicable fees for delivery. Limited Delivery Area. See 7NOW App for Full Terms. ©2026 7-Eleven, Inc. All rights reserved.
        </p>
      </div>

      {/* Store Locator */}
      <div className="store-locator">
        <div className="locator-content">
          <FaMapMarkerAlt />
          <span>Store Locator</span>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <FaArrowRight className="arrow" />
        </div>
        
        
      </div>

    </section>
  );
};

export default SectionSeven;