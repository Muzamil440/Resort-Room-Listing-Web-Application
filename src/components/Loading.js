import React from 'react';
import loadingArrow from '../images/gif/loading-arrow.gif';

export default function Loading() {
  return (
    <div>
      <h5>Rooms Data Loading...</h5>
      <img src={loadingArrow} alt="" />
    </div>
  );
}
