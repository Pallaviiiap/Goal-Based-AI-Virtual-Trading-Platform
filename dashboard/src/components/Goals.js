import React, { useEffect, useMemo, useState } from "react";
import { Plus, Target, Trash2, Pencil, ArrowDownToLine, ArrowUpFromLine } from "lucide-react";
import api, { getApiError } from "../api";

const emptyForm = {
  name: "",
  category: "Custom",
  targetAmount: "",
  targetDate: "",
  monthlyContribution: "",
  priority: "MEDIUM",
  riskPreference: "Moderate",
  description: "",
  status: "Active",
};

const today = new Date().toISOString().slice(0, 10);

const Goals = () => {
  const [summary, setSummary] = useState(null);
  const [portfolio, setPortfolio] = useState(null);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(false);
  const [allocationAmount, setAllocationAmount] = useState("");
  const [allocationMode, setAllocationMode] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const loadData = async () => {
    setIsLoading(true);
    setError("");
    try {
      const [goalResponse, portfolioResponse] = await Promise.all([api.get("/goals/summary"), api.get("/portfolio/summary")]);
      setSummary(goalResponse.data);
      setPortfolio(portfolioResponse.data);
      setSelectedGoal((current) => current ? goalResponse.data.goals.find((goal) => goal.id === current.id) || null : goalResponse.data.goals[0] || null);
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const openCreate = () => {
    setForm({ ...emptyForm, targetDate: "" });
    setEditing(false);
    setShowForm(true);
    setError("");
  };

  const openEdit = () => {
    if (!selectedGoal) return;
    setForm({
      name: selectedGoal.name,
      category: selectedGoal.category,
      targetAmount: selectedGoal.targetAmount,
      targetDate: new Date(selectedGoal.targetDate).toISOString().slice(0, 10),
      monthlyContribution: selectedGoal.monthlyContribution,
      priority: selectedGoal.priority,
      riskPreference: selectedGoal.riskPreference,
      description: selectedGoal.description,
      status: selectedGoal.status,
    });
    setEditing(true);
    setShowForm(true);
  };

  const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    setError("");
    try {
      const response = editing ? await api.put(`/goals/${selectedGoal.id}`, form) : await api.post("/goals", form);
      setSelectedGoal(response.data);
      setShowForm(false);
      await loadData();
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedGoal || !window.confirm("Are you sure you want to delete this goal?")) return;
    try {
      await api.delete(`/goals/${selectedGoal.id}`);
      setSelectedGoal(null);
      await loadData();
    } catch (requestError) {
      setError(getApiError(requestError));
    }
  };

  const handleAllocation = async (event) => {
    event.preventDefault();
    if (!selectedGoal || !allocationMode) return;
    try {
      const response = await api.post(`/goals/${selectedGoal.id}/${allocationMode}`, { amount: Number(allocationAmount) });
      setSelectedGoal(response.data.goal);
      setAllocationAmount("");
      setAllocationMode("");
      await loadData();
    } catch (requestError) {
      setError(getApiError(requestError));
    }
  };

  const attentionGoals = useMemo(() => (summary?.goals || []).filter((goal) => goal.status === "Active" && goal.monthlyContribution < goal.requiredMonthlyContribution), [summary]);

  if (isLoading) return <main><div className="loading-state">Loading your goals...</div></main>;

  return <main>
    <div className="page-header"><div><p className="eyebrow">PLAN</p><h2>Goals</h2><p>Turn your virtual portfolio into a plan with measurable milestones.</p></div><button className="btn btn-primary" type="button" onClick={openCreate}><Plus size={16} /> Create goal</button></div>
    {error && <div className="auth-error" role="alert">{error}</div>}
    <div className="stat-grid goal-stat-grid">
      <Stat label="Total goals" value={summary?.totalGoals || 0} />
      <Stat label="Active goals" value={summary?.activeGoals || 0} />
      <Stat label="Completed" value={summary?.completedGoals || 0} />
      <Stat label="Overall progress" value={`${summary?.overallProgress || 0}%`} positive={summary?.overallProgress > 0} />
    </div>
    <div className="goals-layout">
      <section className="surface-card goals-list-card"><div className="card-heading"><div><h3>Your goals</h3><p>Progress is calculated from virtual allocations.</p></div><span>{summary?.goals?.length || 0}</span></div>{summary?.goals?.length ? <div className="goal-list">{summary.goals.map((goal) => <button className={selectedGoal?.id === goal.id ? "goal-row selected" : "goal-row"} key={goal.id} type="button" onClick={() => setSelectedGoal(goal)}><span className="goal-icon"><Target size={17} /></span><span className="goal-row-copy"><strong>{goal.name}</strong><small>{goal.category} · {goal.status}</small><span className="goal-progress"><i style={{ width: `${goal.progress}%` }} /></span></span><b>{goal.progress}%</b></button>)}</div> : <div className="empty-goals"><Target size={28} /><h3>No goals yet</h3><p>Create your first goal to start tracking progress.</p><button className="btn btn-primary" type="button" onClick={openCreate}>Create goal</button></div>}</section>
      <section className="surface-card goal-detail-card">{selectedGoal ? <><div className="card-heading"><div><p className="eyebrow">GOAL DETAIL</p><h3>{selectedGoal.name}</h3><p>{selectedGoal.category} · {selectedGoal.riskPreference}</p></div><div className="goal-detail-actions"><button className="icon-button" type="button" title="Edit goal" aria-label="Edit goal" onClick={openEdit}><Pencil size={16} /></button><button className="icon-button danger-icon" type="button" title="Delete goal" aria-label="Delete goal" onClick={handleDelete}><Trash2 size={16} /></button></div></div><div className="goal-amount"><strong>₹{selectedGoal.currentAmount.toLocaleString("en-IN")}</strong><span>of ₹{selectedGoal.targetAmount.toLocaleString("en-IN")}</span></div><div className="goal-large-progress"><i style={{ width: `${selectedGoal.progress}%` }} /></div><div className="goal-detail-grid"><Metric label="Remaining" value={`₹${selectedGoal.remainingAmount.toLocaleString("en-IN")}`} /><Metric label="Target date" value={new Date(selectedGoal.targetDate).toLocaleDateString()} /><Metric label="Required / month" value={`₹${selectedGoal.requiredMonthlyContribution.toLocaleString("en-IN")}`} /><Metric label="Current / month" value={`₹${selectedGoal.monthlyContribution.toLocaleString("en-IN")}`} /></div><p className="goal-description">{selectedGoal.description || "No description added."}</p><div className="allocation-actions"><button className="btn btn-success" type="button" onClick={() => setAllocationMode("contribute")}><ArrowDownToLine size={15} /> Allocate funds</button><button className="btn btn-secondary" type="button" onClick={() => setAllocationMode("withdraw")}><ArrowUpFromLine size={15} /> Release funds</button></div>{allocationMode && <form className="allocation-form" onSubmit={handleAllocation}><label>Amount<input type="number" min="0.01" step="0.01" required value={allocationAmount} onChange={(event) => setAllocationAmount(event.target.value)} /></label><button className="btn btn-primary" type="submit">Confirm {allocationMode}</button></form>}</> : <div className="empty-goals"><Target size={28} /><h3>Select a goal</h3><p>Choose a goal to view its progress and allocation options.</p></div>}</section>
    </div>
    <section className="surface-card insights-card"><div className="card-heading"><div><h3>Portfolio indicators</h3><p>Deterministic observations, not financial advice.</p></div></div><div className="insight-grid">{(portfolio?.indicators || []).map((indicator) => <div className="insight-item" key={indicator.label}><span>{indicator.level}</span><strong>{indicator.label}</strong><p>{indicator.detail}</p></div>)}{(portfolio?.insights || []).map((insight) => <div className="insight-item" key={insight}><span>Insight</span><strong>Portfolio note</strong><p>{insight}</p></div>)}{attentionGoals.length > 0 && <div className="insight-item attention"><span>Attention</span><strong>{attentionGoals.length} goal{attentionGoals.length === 1 ? "" : "s"} need review</strong><p>Current monthly contributions are below the deterministic required amount.</p></div>}</div></section>
    {showForm && <GoalForm form={form} updateField={updateField} onSubmit={handleSubmit} onClose={() => setShowForm(false)} isEditing={editing} isSaving={isSaving} />}
  </main>;
};

const Stat = ({ label, value, positive }) => <article className="stat-card"><div className="stat-card-top"><span>{label}</span></div><div className={positive ? "stat-card-value profit" : "stat-card-value"}>{value}</div></article>;
const Metric = ({ label, value }) => <div className="goal-metric"><span>{label}</span><strong>{value}</strong></div>;

const GoalForm = ({ form, updateField, onSubmit, onClose, isEditing, isSaving }) => <div className="modal-backdrop"><section className="goal-form-modal"><div className="modal-title-row"><div><p className="eyebrow">PLAN</p><h2>{isEditing ? "Edit goal" : "Create goal"}</h2></div><button className="modal-close" type="button" onClick={onClose} aria-label="Close goal form">×</button></div><form className="goal-form" onSubmit={onSubmit}><label>Goal name<input name="name" required value={form.name} onChange={updateField} /></label><label>Category<select name="category" value={form.category} onChange={updateField}>{["Emergency Fund", "Education", "Car", "Travel", "Home", "Retirement", "Custom"].map((option) => <option key={option}>{option}</option>)}</select></label><label>Target amount<input name="targetAmount" type="number" min="0.01" step="0.01" required value={form.targetAmount} onChange={updateField} /></label><label>Target date<input name="targetDate" type="date" min={today} required value={form.targetDate} onChange={updateField} /></label><label>Monthly contribution<input name="monthlyContribution" type="number" min="0" step="0.01" value={form.monthlyContribution} onChange={updateField} /></label><label>Priority<select name="priority" value={form.priority} onChange={updateField}><option>LOW</option><option>MEDIUM</option><option>HIGH</option></select></label><label>Risk preference<select name="riskPreference" value={form.riskPreference} onChange={updateField}><option>Conservative</option><option>Moderate</option><option>Aggressive</option></select></label>{isEditing && <label>Status<select name="status" value={form.status} onChange={updateField}><option>Active</option><option>Paused</option><option>Completed</option></select></label>}<label className="full-field">Description<textarea name="description" rows="3" value={form.description} onChange={updateField} /></label><div className="goal-form-actions"><button className="btn btn-secondary" type="button" onClick={onClose}>Cancel</button><button className="btn btn-primary" type="submit" disabled={isSaving}>{isSaving ? "Saving..." : isEditing ? "Save changes" : "Create goal"}</button></div></form></section></div>;

export default Goals;
