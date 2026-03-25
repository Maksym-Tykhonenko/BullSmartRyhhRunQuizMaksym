import QuizResultScreen from './QuizResultScreen';
import { View, Text, Dimensions, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { ryriqiufonasats } from '../ryriqiufonasats';
import QuizGameScreen from './QuizGameScreen';
import LevelSelectionScreen from './LevelSelectionScreen';
import CategoryCard from '../NutaliLiutKompintens/CategoryCard';

const categories = [
    {
        color: '#4CBDDF',
        image: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/lessons//math.png'),
        textColor: '#095F79',
        description: 'Train logic, arithmetic and attentiveness. Quickly analyze examples and choose the right solution.',
        title: 'Mathematics',
    },
    {
        title: 'History',
        image: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/lessons/histry.png'),
        color: '#61C440',
        textColor: '#1F6608',
        description: 'Test your knowledge of events, dates and facts. Think broadly and learn from the experience of the past.',
    },
    {
        textColor: '#831D7D',
        title: 'English',
        description: 'Improve your vocabulary and language comprehension. Learn English through simple and clear tasks.',
        image: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/lessons/inglsh.png'),
        color: '#F556EB',
    },
];

type Screen = 'categories' | 'levels' | 'quiz' | 'result';

interface Props {
    setActiveTab: (tab: any) => void;
    setIsQuizRunning: (isRunning: boolean) => void;
    setIsResultScreen: (isResult: boolean) => void;
}

export default function ZlufHomeZoq({ setActiveTab, setIsQuizRunning, setIsResultScreen }: Props) {
    const { width, height } = Dimensions.get('window');
    const cardWidth = width * 0.93;
    const cardHeight = height * 0.16;

    const [currentScreen, setCurrentScreen] = useState<Screen>('categories');
    const [selectedCategory, setSelectedCategory] = useState(categories[0]);
    const [selectedLevel, setSelectedLevel] = useState(0);
    const [quizResults, setQuizResults] = useState({ correct: 0, total: 0 });

    React.useEffect(() => {
        setIsQuizRunning(currentScreen === 'quiz');
        setIsResultScreen(currentScreen === 'result');
    }, [currentScreen]);

    const handleCategorySelect = (category: typeof categories[0]) => {
        setSelectedCategory(category);
        setCurrentScreen('levels');
    };

    const handleLevelSelect = (level: number) => {
        setSelectedLevel(level);
        setCurrentScreen('quiz');
        setIsQuizRunning(true);
    };

    const handleQuizComplete = (correctAnswers: number, totalQuestions: number) => {
        setQuizResults({ correct: correctAnswers, total: totalQuestions });
        setCurrentScreen('result');
        setIsQuizRunning(false);
        setIsResultScreen(true);
    };

    const handleResultNext = () => {
        setCurrentScreen('levels');
        setIsResultScreen(false);
    };

    const handleBackToCategories = () => {
        setCurrentScreen('categories');
    };

    const handleBackToLevels = () => {
        setCurrentScreen('levels');
        setIsQuizRunning(false);
    };

    if (currentScreen === 'levels') {
        return (
            <LevelSelectionScreen
                category={selectedCategory}
                onBack={handleBackToCategories}
                onLevelSelect={handleLevelSelect}
            />
        );
    }

    if (currentScreen === 'quiz') {
        return (
            <QuizGameScreen
                category={selectedCategory.title}
                level={selectedLevel}
                onComplete={handleQuizComplete}
                onBack={handleBackToLevels} // додано
            />
        );
    }

    if (currentScreen === 'result') {
        return (
            <QuizResultScreen
                correctAnswers={quizResults.correct}
                category={selectedCategory.title}
                onNext={handleResultNext}
                totalQuestions={quizResults.total}
                level={selectedLevel}
            />
        );
    }

    return (
        <View style={{
            backgroundColor: 'transparent',
            justifyContent: 'flex-start',
            flex: 1,
            alignItems: 'center',
        }}>
            <Text style={{
                fontFamily: ryriqiufonasats.runfyrtSedi,
                color: '#fff',
                textAlign: 'center',
                marginVertical: height * 0.025,
                fontSize: width * 0.09,
            }}>
                Choose a category
            </Text>
            {categories.map((category, idx) => (
                <TouchableOpacity key={idx} onPress={() => handleCategorySelect(category)}>
                    <CategoryCard
                        key={category.title}
                        props={{
                            ...category,
                            imageviewwidth: '30%',
                            cardHeight,
                            height,
                            cardWidth,
                            width,
                        }}
                        isDetlOpnd={false}
                        anzstls={undefined}
                        imagemult={1}
                    />
                </TouchableOpacity>
            ))}
        </View>
    );
}
