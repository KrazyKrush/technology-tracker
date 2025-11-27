import './App.css';
import TechnologyCard from './components/TechnologyCard';

function App() {
    const technologies = [
        { 
            id: 1, 
            title: 'React Components', 
            description: 'Изучение базовых компонентов React и их жизненного цикла', 
            status: 'completed' 
        },
        { 
            id: 2, 
            title: 'JSX Syntax', 
            description: 'Освоение синтаксиса JSX и правил работы с ним', 
            status: 'in-progress' 
        },
        { 
            id: 3, 
            title: 'State Management', 
            description: 'Работа с состоянием компонентов используя useState', 
            status: 'not-started' 
        },
        { 
            id: 4, 
            title: 'Props System', 
            description: 'Передача данных между компонентами через props', 
            status: 'not-started' 
        },
        { 
            id: 5, 
            title: 'Event Handling', 
            description: 'Обработка событий в React компонентах', 
            status: 'in-progress' 
        }
    ];

    return (
        <div className="App">
            <header className="App-header">
                <h1>Трекер изучения технологий</h1>
                <p>Отслеживайте ваш прогресс в изучении React</p>
            </header>
            
            <div className="technologies-container">
                <h2>Дорожная карта изучения</h2>
                {technologies.map(tech => (
                    <TechnologyCard
                        key={tech.id}
                        title={tech.title}
                        description={tech.description}
                        status={tech.status}
                    />
                ))}
            </div>
        </div>
    );
}

export default App;