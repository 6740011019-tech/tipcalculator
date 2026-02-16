"use client";
import { useState } from "react";

const BillForm = ({ setBill }: any) => {

  const handleChange = (e: any) => {
    setBill(Number(e.target.value));
  };

  return (
    <div>
      <label>Bill Amount : </label>
      <input type="number" placeholder="Type here" onChange={handleChange}  />
    </div>
  );
};

const HandleTip = ({ bill, setTipTotal, setBillTotal }: any) => {

  const [clicked, setClicked] = useState(false);

  const handleClick = () => {

    let tip = 0;

    if (!clicked) {
      tip = bill * 0.05;   
    } else {
      tip = 0;
    }

    setTipTotal(tip);
    setBillTotal(bill + tip);
    setClicked(!clicked);
  };

  return (
    <div>
      <button onClick={handleClick}>
        {clicked ? "Remove Tip" : "Add Tip 5%"}
      </button>
    </div>
  );
};



const ShowSummary = ({ tipTotal, billTotal }: any) => {
  return (
    <div>
      <p>Tip Total : {tipTotal}</p>
      <p>Bill Total : {billTotal}</p>
    </div>
  );
};

export default function HomePage() {
  const [bill, setBill] = useState(0);
  const [tipTotal, setTipTotal] = useState(0);
  const [billTotal, setBillTotal] = useState(0);

  return (
    <div>
      <h1>Tip Calculator</h1>

      <BillForm setBill={setBill} />

      <HandleTip 
        bill={bill}
        setTipTotal={setTipTotal}
        setBillTotal={setBillTotal}
      />
      <ShowSummary 
        tipTotal={tipTotal}
        billTotal={billTotal}
      />
    </div>
  );
}
