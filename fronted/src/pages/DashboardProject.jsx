import ProjectForm from "../components/Project/ProjectForm";

export default function DashboardProject() {
    return (
        <div>
            <h1>My Projects</h1>
            <ProjectForm onSubmit={(formData) => console.log(formData)} />
        </div>
    );
}
