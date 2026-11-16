import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../config/axiosInstance";
import { SubscriptionPageLayout } from "./SubscriptionPageLayout";
import "./Subscription.css";

// Exit survey. Values are stored verbatim on the subscription record so the
// reason survives on the admin Users page for churn follow-up.
const CANCEL_REASONS = [
  "Not ready yet",
  "Cannot afford it / too expensive",
  "Didn't like it",
  "Not using it enough",
  "Found another solution",
  "Technical issues",
  "Just taking a break",
  "Other",
];

const OTHER_REASON = "Other";

export const CancelSubscription = () => {
  const [selectedReason, setSelectedReason] = useState("");
  const [otherDetails, setOtherDetails] = useState("");
  const [step, setStep] = useState("survey"); // survey -> confirm
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const reasonText = selectedReason === OTHER_REASON
    ? (otherDetails.trim() ? `${OTHER_REASON}: ${otherDetails.trim()}` : OTHER_REASON)
    : selectedReason;

  const handleReview = (e) => {
    e.preventDefault();
    if (!selectedReason) {
      toast.error("Please tell us why you're canceling");
      return;
    }
    if (selectedReason === OTHER_REASON && !otherDetails.trim()) {
      toast.error("Please tell us a little more about your reason");
      return;
    }
    setStep("confirm");
  };

  const handleConfirm = async () => {
    setLoading(true);
    try {
      // The reason is persisted on the subscription record (and echoed in the
      // cancellation notification) — previously it was collected and discarded.
      const res = await api.post("/billing/cancel", {
        reason: reasonText || undefined,
      });
      toast.success(res.data?.message || "Subscription will cancel at the end of the paid period");
      navigate("/subscriptions/manage");
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to cancel subscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SubscriptionPageLayout
      pageTitle="Cancel Subscription"
      subtitle="We're sorry to see you go. Access continues until the end of your paid period."
    >
      {step === "confirm" ? (
        <div className="sub-card">
          <h3 className="sub-card-title">Are you sure you want to cancel?</h3>
          <div className="sub-confirm-box">
            <p className="sub-confirm-text">
              Your subscription will stop renewing and premium access will end at the close of the
              current paid period. You can resubscribe at any time.
            </p>
            <p className="sub-confirm-reason">
              <span>Reason you gave us</span>
              <strong>{reasonText}</strong>
            </p>
          </div>

          <div className="sub-actions sub-actions-end">
            <button
              type="button"
              className="sub-btn sub-btn-primary"
              onClick={() => navigate("/subscriptions/manage")}
            >
              No, Keep My Subscription
            </button>
            <button
              type="button"
              className="sub-btn sub-btn-danger"
              onClick={handleConfirm}
              disabled={loading}
            >
              {loading ? "Canceling…" : "Yes, Cancel My Subscription"}
            </button>
          </div>

          <button
            type="button"
            className="sub-link-btn sub-link-btn-end"
            onClick={() => setStep("survey")}
            disabled={loading}
          >
            Go back and change my answer
          </button>
        </div>
      ) : (
        <div className="sub-card">
          <h3 className="sub-card-title">Why are you canceling?</h3>
          <form className="sub-form" onSubmit={handleReview}>
            <div className="sub-reason-list">
              {CANCEL_REASONS.map((reason) => (
                <label
                  key={reason}
                  className={`sub-reason-item ${selectedReason === reason ? "selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="cancel-reason"
                    value={reason}
                    checked={selectedReason === reason}
                    onChange={() => setSelectedReason(reason)}
                  />
                  {reason}
                </label>
              ))}
            </div>

            {selectedReason === OTHER_REASON && (
              <div className="sub-form-group">
                <label htmlFor="cancel-other">Tell us more</label>
                <textarea
                  id="cancel-other"
                  className="sub-textarea"
                  rows={3}
                  maxLength={400}
                  placeholder="What made you decide to cancel?"
                  value={otherDetails}
                  onChange={(e) => setOtherDetails(e.target.value)}
                />
              </div>
            )}

            <p className="sub-note">
              Prefer to pause or update your card instead? Use the Stripe Customer Portal from
              Manage Subscription.
            </p>

            <div className="sub-actions sub-actions-end">
              <button
                type="button"
                className="sub-btn sub-btn-primary"
                onClick={() => navigate("/subscriptions/manage")}
              >
                Keep My Subscription
              </button>
              <button type="submit" className="sub-btn sub-btn-danger">
                Continue
              </button>
            </div>
          </form>
        </div>
      )}
    </SubscriptionPageLayout>
  );
};
