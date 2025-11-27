import './TechnologyCard.css';

function TechnologyCard({ title, description, status }) {
    return (
        <div className={`technology-card ${status}`}>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="status-indicator">
                Статус: {getStatusText(status)}
            </div>
        </div>
    );
}

function getStatusText(status) {
    const statusMap = {
        'completed': 'Изучено',
        'in-progress': 'В процессе',
        'not-started': 'Не начато'
    };
    return statusMap[status] || status;
}

export default TechnologyCard;