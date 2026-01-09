import { useState, useEffect } from "react";
import type { Member } from "../../data/member";
import "./Member.css";

type Props = {
  isOpen: boolean;
  initialData: Member | null; // null → Add, Member → Edit
  members: Member[];
  onClose: () => void;
  onSubmit: (member: Member) => void;
};

export default function MemberForm({
  isOpen,
  initialData,
  members,
  onClose,
  onSubmit,
}: Props) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [investment, setInvestment] = useState("");

  const [errors, setErrors] = useState<string[]>([]);
  const [isValid, setIsValid] = useState(false);

  const [hasSubmitted, setHasSubmitted] = useState(false);

  useEffect(() => {
    if (initialData) {
      // Edit mode → prefill
      setName(initialData.name);
      setMobile(initialData.mobile);
      setInvestment(initialData.investment.toString());
    } else {
      // Add mode → reset form
      setName("");
      setMobile("");
      setInvestment("");
    }

    setErrors([]);
    setIsValid(false);
    setHasSubmitted(false);
  }, [initialData, isOpen]);

  useEffect(() => {
    if (hasSubmitted) {
      validateForm();
    }
  }, [name, mobile, investment]);


  function submitHandler(e: React.FormEvent) {
    e.preventDefault();
    setHasSubmitted(true);

    const valid = validateForm();
    if (!valid) return;

    const member: Member = {
      id: initialData ? initialData.id : Date.now(),
      name:name.trim(),
      mobile:mobile.trim(),
      investment: Number(investment),
    };

    onSubmit(member);
    onClose();
  }

  function validateForm() {
    const validationErrors: string[] = [];

    const trimmedName = name.trim();
    const trimmedMobile = mobile.trim();

    // Name uniqueness
    const nameExists = members.some(
      (m) =>
        m.name.toLowerCase() === trimmedName.toLowerCase() 
      && m.id !== initialData?.id
    );

    if (!trimmedName) validationErrors.push("Name is required");
  else if (nameExists) validationErrors.push("Name already exists");

    // Mobile validation
    if (!/^\d{10}$/.test(trimmedMobile)) {
      validationErrors.push("Mobile number must be exactly 10 digits");
    }

    const mobileExists = members.some(
      (m) => m.mobile === trimmedMobile && m.id !== initialData?.id
    );

    if (mobileExists) {
      validationErrors.push("Mobile number already exists");
    }

    // Investment validation
    if (Number(investment) < 10000) {
      validationErrors.push(
        "Investment must be greater or equal to than ₹10,000"
      );
    }

    setErrors(validationErrors);
    setIsValid(validationErrors.length === 0);

    return validationErrors.length === 0;
  }

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>{initialData ? "Edit Member" : "Add Member"}</h3>

        <form onSubmit={submitHandler}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Mobile Number"
            value={mobile}
            required
            onChange={(e) => setMobile(e.target.value)}
          />

          <input
            type="number"
            placeholder="Investment Amount"
            value={investment}
            required
            onChange={(e) => setInvestment(e.target.value)}
          />

          {hasSubmitted && errors.length > 0 && (
            <ul
              style={{ color: "red", fontSize: "12px", marginBottom: "10px" }}
            >
              {errors.map((err) => (
                <li key={err}>{err}</li>
              ))}
            </ul>
          )}

          <div className="modal-actions">
            <button type="button" className="secondary-btn" onClick={onClose}>
              Cancel
            </button>

            <button
              type="submit"
              className="primary-btn"
              disabled={hasSubmitted && !isValid}
            >
              {initialData ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
