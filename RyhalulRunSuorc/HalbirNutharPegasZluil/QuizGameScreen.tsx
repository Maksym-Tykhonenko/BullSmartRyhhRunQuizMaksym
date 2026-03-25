import React, { useState, useRef, useEffect, } from 'react';
import qesinots from '../BizuqartHyriAsest/qesinots';
import AsyncStorage from '@react-native-async-storage/async-storage';
const { width, height } = Dimensions.get('window');
import { ryriqiufonasats } from '../ryriqiufonasats';
import {Image, View, ImageBackground, 
    Text, TouchableOpacity, Dimensions, 
    Animated,  } from 'react-native';

interface QuizGameProps {
    category: string;
    level: number;
    onComplete: (correctAnswers: number, totalQuestions: number) => void;
    onBack: () => void; // додано
}

interface Question {
    question: string;
    options: string[];
    answer: number;
}

const QUESTIONS_PER_QUIZ = 5;
const QUIZ_TIME = 60; // 60 секунд на весь квіз

const categoryRanges = {
    'Mathematics': { start: 0, end: 30 },
    'History': { start: 30, end: 60 },
    'English': { start: 60, end: 90 },
};

export default function QuizGameScreen({ category, level, onComplete, onBack }: QuizGameProps) {
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [correctAnswers, setCorrectAnswers] = useState(0);
    const [wrongAnswers, setWrongAnswers] = useState(0);
    const [currentStreak, setCurrentStreak] = useState(0);
    const [quizTimeLeft, setQuizTimeLeft] = useState(QUIZ_TIME);
    const [answered, setAnswered] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

    const bullPosition = useRef(new Animated.Value(0)).current;
    const wallShake = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        loadQuestions();
    }, []);

    useEffect(() => {
        if (quizTimeLeft > 0 && questions.length > 0 && currentQuestionIndex < questions.length) {
            const timer = setTimeout(() => setQuizTimeLeft(quizTimeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else if (quizTimeLeft === 0) {
            // Коли час закінчився — завершити квіз
            updateStatistics(correctAnswers, wrongAnswers + (questions.length - currentQuestionIndex), currentStreak);
            onComplete(correctAnswers, questions.length);
        }
    }, [quizTimeLeft, questions.length, currentQuestionIndex]);

    const loadQuestions = () => {
        const range = categoryRanges[category as keyof typeof categoryRanges];
        const categoryQuestions = qesinots.slice(range.start, range.end);

        const shuffled = [...categoryQuestions].sort(() => Math.random() - 0.5);
        const selected = shuffled.slice(0, QUESTIONS_PER_QUIZ);

        setQuestions(selected);
    };

    const handleAnswer = (answerIndex: number) => {
        if (answered || quizTimeLeft === 0) return;

        setAnswered(true);
        setSelectedAnswer(answerIndex);

        const isCorrect = answerIndex === questions[currentQuestionIndex].answer;

        if (isCorrect) {
            setCorrectAnswers(correctAnswers + 1);
            setCurrentStreak(currentStreak + 1);
            animateBullSuccess();
        } else {
            setWrongAnswers(wrongAnswers + 1);
            setCurrentStreak(0);
            animateBullCrash(answerIndex);
        }

        setTimeout(() => {
            if (currentQuestionIndex < questions.length - 1 && quizTimeLeft > 0) {
                setCurrentQuestionIndex(currentQuestionIndex + 1);
                setAnswered(false);
                setSelectedAnswer(null);
                bullPosition.setValue(0);
            } else {
                const finalCorrect = correctAnswers + (isCorrect ? 1 : 0);
                const finalWrong = wrongAnswers + (isCorrect ? 0 : 1);
                const finalStreak = isCorrect ? currentStreak + 1 : 0;
                updateStatistics(finalCorrect, finalWrong, finalStreak);
                onComplete(finalCorrect, questions.length);
            }
        }, 2000);
    };

    const updateStatistics = async (finalCorrect: number, finalWrong: number, finalStreak: number) => {
        try {
            const categoryKey = category.toLowerCase();
            const statKey = `stat_${categoryKey}`;
            const stored = await AsyncStorage.getItem(statKey);

            let stats = stored ? JSON.parse(stored) : {
                stars: 0,
                correct: 0,
                wrong: 0,
                streak: 0
            };

            // Оновлюємо статистику
            stats.correct += finalCorrect;
            stats.wrong += finalWrong;

            // Оновлюємо максимальний streak
            if (finalStreak > stats.streak) {
                stats.streak = finalStreak;
            }

            await AsyncStorage.setItem(statKey, JSON.stringify(stats));
        } catch (error) {
            console.error('Error updating statistics:', error);
        }
    };

    const animateBullSuccess = () => {
        Animated.timing(bullPosition, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
        }).start();
    };

    const animateBullCrash = (wallIndex: number) => {
        const targetValue = wallIndex === 0 ? -0.3 : 0.3;

        Animated.sequence([
            Animated.timing(bullPosition, {
                toValue: targetValue,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.parallel([
                Animated.sequence([
                    Animated.timing(wallShake, {
                        toValue: 10,
                        duration: 50,
                        useNativeDriver: true,
                    }),
                    Animated.timing(wallShake, {
                        toValue: -10,
                        duration: 50,
                        useNativeDriver: true,
                    }),
                    Animated.timing(wallShake, {
                        toValue: 0,
                        duration: 50,
                        useNativeDriver: true,
                    }),
                ]),
            ]),
        ]).start();
    };

    if (questions.length === 0) {
        return <View style={{ flex: 1, backgroundColor: 'transparent' }} />;
    }

    const currentQuestion = questions[currentQuestionIndex];
    const bullTranslateY = bullPosition.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -height * 0.4],
    });

    return (
        <View style={{ flex: 1, }}>
            <Image style={{
                    position: 'absolute',
                    flex: 1,
                    width: width * 1.4,
                    top: 0, height: height, alignSelf: 'center',
                }}
                source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/roadback.png')}
                resizeMode="cover"
            />
            <View style={{ flex: 1, paddingHorizontal: width * 0.04, paddingTop: height * 0.01,}}>
                <View style={{
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: height * 0.017,
                    alignSelf: 'center',
                    gap: width * 0.019,
                    width: width * 0.91,
                    flexDirection: 'row',
                }}>
                    <TouchableOpacity onPress={onBack} // додано
                    >
                        <Image
                            source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/swpleft.png')} style={{
                                width: width * 0.14,
                                resizeMode: 'contain',
                                height: width * 0.14,
                            }}
                        />
                    </TouchableOpacity>

                    <View style={{
                        backgroundColor: '#AD10A3',
                        padding: width * 0.06,
                        flex: 1,
                        alignItems: 'center',
                        borderColor: '#E9D274',
                        borderWidth: width * 0.007,
                        borderRadius: width * 0.06,
                    }}>
                        <Text style={{
                            color: '#E9D274',
                            fontSize: width * 0.065,
                            marginBottom: height * 0.015,
                            fontFamily: ryriqiufonasats.runfyrtSedi,
                        }}>
                            {category}
                        </Text>
                        <Text style={{
                            fontSize: width * 0.055,
                            fontFamily: ryriqiufonasats.runfyrtRel,
                            color: '#fff',
                            textAlign: 'center',
                        }}>
                            {currentQuestion.question}
                        </Text>
                    </View>
                </View>

                <View style={{
                    marginBottom: height * 0.03,
                    borderRadius: width * 0.03,
                    paddingHorizontal: width * 0.08,
                    gap: width * 0.03,
                    backgroundColor: '#65065F',
                    alignSelf: 'center',
                    paddingVertical: height * 0.015,
                    alignItems: 'center',
                    flexDirection: 'row',
                }}>
                    <Image
                        source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/clodynnik.png')}
                        style={{
                            width: width * 0.07,
                            height: width * 0.07,
                            resizeMode: 'contain',
                        }}
                    />
                    <Text style={{
                        fontSize: width * 0.05,
                        fontFamily: ryriqiufonasats.runfyrtSedi,
                        color: '#fff',
                    }}>
                        00:{quizTimeLeft < 10 ? `0${quizTimeLeft}` : quizTimeLeft}
                    </Text>
                </View>

                <View style={{ flex: 1, paddingBottom: height * 0.05 }}>
                    <View style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        height: height * 0.3,
                    }}>
                        {currentQuestion.options.map((option, index) => (
                            <AnswerWall
                                key={index}
                                option={option}
                                index={index}
                                onPress={() => handleAnswer(index)}
                                disabled={answered}
                                isCorrect={index === currentQuestion.answer}
                                isSelected={selectedAnswer === index}
                                answered={answered}
                                shake={wallShake}
                            />
                        ))}
                    </View>

                    <Animated.View style={{
                        position: 'absolute',
                        bottom: height * 0.05,
                        left: selectedAnswer === 1 ? '70%' : '25%',
                        marginLeft: -width * 0.15,
                        transform: [{ translateY: bullTranslateY }],
                    }}>
                        <Image
                            source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/dresspers/basc.png')}
                            style={{
                                width: width * 0.4,
                                height: width * 0.4,
                            }}
                            resizeMode='contain'
                        />
                    </Animated.View>
                </View>
            </View>
        </View>
    );
}

interface AnswerWallProps {
    option: string;
    index: number;
    onPress: () => void;
    disabled: boolean;
    isCorrect: boolean;
    isSelected: boolean;
    answered: boolean;
    shake: Animated.Value;
}

function AnswerWall({ option, index, onPress, disabled, isCorrect, isSelected, answered, shake }: AnswerWallProps) {
    const shakeTransform = index === 0 ?
        { translateX: shake } :
        { translateX: Animated.multiply(shake, -1) };

    return (
        <Animated.View style={{
            width: width * 0.4,
            transform: [shakeTransform],
        }}>
            <TouchableOpacity
                onPress={onPress}
                disabled={disabled}
                style={{
                    backgroundColor: answered && isSelected && !isCorrect ? '#8B2E2E' : '#8B5A2B',
                    borderWidth: width * 0.005,
                    borderColor: answered && isSelected ? (isCorrect ? '#4CAF50' : '#F44336') : '#654321',
                    opacity: disabled ? 0.8 : 1,
                }}
            >
                <ImageBackground style={{
                    width: '100%',
                    height: width * 0.4,
                    alignItems: 'center',
                    justifyContent: 'center',

                }} resizeMode='stretch' source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/wall.png')}>
                    <Text style={{
                        fontSize: width * 0.07,
                        fontFamily: ryriqiufonasats.runfyrtSedi,
                        color: '#fff',
                        textAlign: 'center',
                    }}>
                        {option}
                    </Text>
                </ImageBackground>
            </TouchableOpacity>
        </Animated.View>
    );
}
