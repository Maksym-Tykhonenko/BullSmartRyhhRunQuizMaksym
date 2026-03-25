import { CameraRoll } from '@react-native-camera-roll/camera-roll';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    View, Text, Dimensions,
    Image, Animated, TouchableOpacity, Share,
    PermissionsAndroid, Platform,
} from 'react-native';
import nowklege from '../BizuqartHyriAsest/nowklege';
import CategoryCard from '../NutaliLiutKompintens/CategoryCard';
import React, { useState, useEffect, useRef } from 'react';
import ViewShot from 'react-native-view-shot';
import BasicKnopLumartil from '../NutaliLiutKompintens/BasicKnopLumartil';
import { ryriqiufonasats } from '../ryriqiufonasats';

const LIGHT_PURPLE = '#AD10A3';
const DARK_PURPLE = '#65065F';
const ACTIVE_TEXT = '#E9D274';
const INACTIVE_TEXT = '#3F023B';

const { width, height } = Dimensions.get('window');
const cardWidth = width * 0.35;
const cardHeight = height * 0.073;
const borderRadius = width * 0.04;
const categoryBtnHeight = height * 0.06;
const categoryBtnWidth = width * 0.44;
const wallpaperImgSize = width * 0.64;
const wallpaperImgRadius = width * 0.06;
const arrowBtnSize = width * 0.13;

// Додаємо price для кожного скіна
const skins = [
    {
        req: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/dresspers/basc.png'), price: 0, id: 0,
    },
    {
        price: 3, req: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/dresspers/smrtwithformulas.png'), id: 1,
    },
    {
        req: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/dresspers/histrwithtirem.png'), id: 2, price: 5,
    },
    {
        id: 3, price: 10, req: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/dresspers/engls.png'),
    },
    {
        id: 4, req: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/dresspers/thetseb.png'), price: 25,
    },
];

export default function CustomizeAppAndWilpaiprs({ isDetlOpnd, setDetalIsOpnd }: { isDetlOpnd: boolean, setDetalIsOpnd: React.Dispatch<React.SetStateAction<boolean>> }) {
    const [activeCategory, setActiveCategory] = useState<'Wallpapers' | 'Skins'>('Wallpapers');
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [booksusrs, setBooksusrs] = useState<number>(0);
    const [activeSkinId, setActiveSkinId] = useState<number>(0);
    const [purchasedSkins, setPurchasedSkins] = useState<number[]>([]);
    const bannerAnim = useRef(new Animated.Value(0)).current;

    // wallpapers from nowklege
    const wallpapers = nowklege.map(item => ({
        image: item.image,
        title: item.title,
        description: item.description
    }));

    const items = activeCategory === 'Wallpapers' ? wallpapers : skins;

    // Ініціалізація даних з AsyncStorage
    useEffect(() => {
        (async () => {
            // Книги
            const books = await AsyncStorage.getItem('booksusrs');
            if (books) setBooksusrs(Number(books));

            // Активний скин
            const storedActiveSkin = await AsyncStorage.getItem('activeSkinId');
            let activeSkin = storedActiveSkin !== null ? Number(storedActiveSkin) : 0;

            // Куплені скіни
            const storedPurchased = await AsyncStorage.getItem('purchasedSkins');
            let purchased = storedPurchased ? JSON.parse(storedPurchased) : [];

            // Якщо нема куплених — додаємо перший скин
            if (!purchased.includes(0)) {
                purchased = [0, ...purchased];
                await AsyncStorage.setItem('purchasedSkins', JSON.stringify(purchased));
            }
            // Якщо активний не куплений — робимо перший активним
            if (!purchased.includes(activeSkin)) {
                activeSkin = 0;
                await AsyncStorage.setItem('activeSkinId', '0');
            }

            setActiveSkinId(activeSkin);
            setPurchasedSkins(purchased);
        })();
    }, []);

    // При зміні активного скіна — зберігаємо
    const setActiveSkin = async (skinId: number) => {
        setActiveSkinId(skinId);
        await AsyncStorage.setItem('activeSkinId', String(skinId));
    };

    // Купити скин з перевіркою книг
    const buySkin = async (skinId: number) => {
        const skin = skins.find(s => s.id === skinId);
        if (!skin) return;
        if (booksusrs < skin.price) {
            showNotEnoughBooksBanner();
            return;
        }
        const newBooks = booksusrs - skin.price;
        setBooksusrs(newBooks);
        await AsyncStorage.setItem('booksusrs', String(newBooks));
        const newPurchased = [...purchasedSkins, skinId];
        setPurchasedSkins(newPurchased);
        await AsyncStorage.setItem('purchasedSkins', JSON.stringify(newPurchased));
        await setActiveSkin(skinId);
    };

    // При зміні категорії — скидаємо selectedIndex
    useEffect(() => {
        setSelectedIndex(0);
    }, [activeCategory]);

    // Визначаємо статус кнопки для скіна
    let skinBtnText = 'Dress';
    let skinBtnDisabled = false;
    if (activeCategory === 'Skins') {
        const skin = skins[selectedIndex];
        if (activeSkinId === skin.id) {
            skinBtnText = 'Dressed';
            skinBtnDisabled = true;
        } else if (purchasedSkins.includes(skin.id)) {
            skinBtnText = 'Dress';
            skinBtnDisabled = false;
        } else {
            skinBtnText = `Buy for ${skin.price}`;
            skinBtnDisabled = false;
        }
    }

    // Анімований банер
    const showNotEnoughBooksBanner = () => {
        Animated.sequence([
            Animated.timing(bannerAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.delay(1500),
            Animated.timing(bannerAnim, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }),
        ]).start();
    };

    // Android permission logic (copied and renamed)
    const askPreviewAndroidPerm = async () => {
        if (Platform.OS !== 'android') return true;
        try {
            const apiLevel = Platform.Version;
            if (apiLevel >= 33) {
                const granted = await PermissionsAndroid.request(
                    'android.permission.READ_MEDIA_IMAGES' as any,
                    {
                        title: 'Media Permission Required',
                        message: 'App needs access to your media to save wallpapers',
                        buttonNeutral: 'Ask Me Later',
                        buttonNegative: 'Cancel',
                        buttonPositive: 'OK',
                    },
                );
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } else {
                const granted = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
                    {
                        title: 'Storage Permission Required',
                        message: 'App needs access to your storage to save wallpapers',
                        buttonNeutral: 'Ask Me Later',
                        buttonNegative: 'Cancel',
                        buttonPositive: 'OK',
                    },
                );
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            }
        } catch (err) {
            return false;
        }
    };

    // Animated modal for save/share
    const showPreviewSaveModal = (text: string) => {
        setPreviewSaveText(text);
        setPreviewSaveVisible(true);
        Animated.spring(previewSaveAnim, {
            toValue: 1,
            useNativeDriver: true,
            friction: 6,
            tension: 90,
        }).start();
        setTimeout(() => {
            Animated.spring(previewSaveAnim, {
                toValue: 0,
                useNativeDriver: true,
                friction: 6,
                tension: 90,
            }).start(() => setPreviewSaveVisible(false));
        }, 1600);
    };

    // Save preview image
    const handlePreviewSave = async () => {
        try {
            if (Platform.OS === 'android') {
                const hasPerm = await askPreviewAndroidPerm();
                if (!hasPerm) {
                    showPreviewSaveModal('Permission denied');
                    return;
                }
            }
            const uri = await previewShotRef.current?.capture();
            if (!uri) throw new Error('Failed to capture image');
            await CameraRoll.save(uri, { type: 'photo' });
            showPreviewSaveModal('Saved to gallery!');
        } catch (e: any) {
            showPreviewSaveModal(`Error: ${e?.message || 'Unknown error'}`);
        }
    };

    // Share preview image
    const handlePreviewShare = async () => {
        try {
            const uri = await previewShotRef.current?.capture();
            await Share.share({ url: uri });
        } catch (e) {
            showPreviewSaveModal('Error: Failed to share');
        }
    };

    const previewShotRef = useRef<any>(null);
    const [previewSaveVisible, setPreviewSaveVisible] = useState(false);
    const previewSaveAnim = useRef(new Animated.Value(0)).current;
    const [previewSaveText, setPreviewSaveText] = useState('');

    return (
        <View style={{ backgroundColor: 'transparent', alignItems: 'center', flex: 1, justifyContent: 'flex-start', }}>
            {/* Preview Save/Share Modal */}
            {previewSaveVisible && (
                <Animated.View
                    style={{
                        position: 'absolute',
                        opacity: previewSaveAnim,
                        right: 0,
                        zIndex: 100,
                        left: 0,
                        top: height * 0.3,
                        alignItems: 'center',
                        transform: [
                            {
                                scale: previewSaveAnim.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [0.92, 1],
                                }),
                            },
                        ],
                    }}
                    pointerEvents="none"
                >
                    <View style={{
                        shadowColor: '#65065F',
                        borderColor: '#E9D274',
                        borderRadius: width * 0.07,
                        borderWidth: 2,
                        shadowOffset: { width: 0, height: 6 },
                        elevation: 8,
                        shadowOpacity: 0.18,
                        shadowRadius: 16,
                        backgroundColor: '#AD10A3',
                        paddingHorizontal: width * 0.13,
                        paddingVertical: height * 0.022,
                    }}>
                        <Text style={{
                            letterSpacing: 0.2,
                            fontFamily: ryriqiufonasats.runfyrtSedi,
                            fontSize: width * 0.055,
                            textAlign: 'center',
                            color: '#fff',
                            fontWeight: 'bold',
                        }}>
                            {previewSaveText}
                        </Text>
                    </View>
                </Animated.View>
            )}
            {/* Кількість книжок */}
            <CategoryCard props={{
                    height,
                    title: String(booksusrs).padStart(3, '0'),
                    cardHeight,
                    image: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/bookraed.png'),
                    textColor: '#fff',
                    cardWidth,
                    imageviewwidth: '39%',
                    width,
                }} imagemult={0.8} anzstls={{
                    marginVertical: height * 0.025,
                }}
            />

            {/* Категорії */}
            <View style={{
                marginBottom: height * 0.03,
                justifyContent: 'space-between',
                flexDirection: 'row',
                width: width * 0.9,
            }}>
                {['Wallpapers', 'Skins'].map((cat) => (
                    <TouchableOpacity
                        key={cat}
                        style={{
                            alignItems: 'center',
                            borderColor: activeCategory === cat ? ACTIVE_TEXT : 'transparent',
                            backgroundColor: activeCategory === cat ? LIGHT_PURPLE : DARK_PURPLE,
                            height: categoryBtnHeight,
                            borderRadius,
                            justifyContent: 'center',
                            borderWidth: activeCategory === cat ? width * 0.004 : 0,
                            width: categoryBtnWidth,
                        }}
                        onPress={() => {
                            setSelectedIndex(0);
                            setActiveCategory(cat as 'Wallpapers' | 'Skins')
                        }}
                    >
                        <Text style={{
                            letterSpacing: 0.5,
                            fontFamily: ryriqiufonasats.runfyrtSedi,
                            fontSize: width * 0.055,
                            color: activeCategory === cat ? ACTIVE_TEXT : INACTIVE_TEXT,
                        }}>{cat}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Wallpaper/Skin preview */}
            {items.length > 0 && (
                <View style={{
                    shadowOpacity: activeCategory !== 'Wallpapers' ? 1 : 0,
                    width: wallpaperImgSize,
                    borderRadius: activeCategory === 'Wallpapers' ? wallpaperImgRadius : width * 0.5,
                    shadowRadius: width * 0.1,
                    height: wallpaperImgSize,
                    alignItems: 'center',
                    justifyContent: 'center',
                    shadowOffset: { width: 0, height: 0 },
                    elevation: 100,
                    shadowColor: '#FFF9CC',
                    marginTop: height * 0.019,
                    backgroundColor: activeCategory === 'Wallpapers' ? '#fff' : 'transparent',
                }}>
                    {/* ViewShot for preview */}
                    <ViewShot
                        options={{     quality: 1,format: 'png',  result: 'tmpfile',
                        }}
                        ref={previewShotRef}
                        style={{
                            height: wallpaperImgSize,
                            borderRadius: wallpaperImgRadius,
                            overflow: 'hidden',
                            width: wallpaperImgSize,
                        }}
                    >
                        <Image
                            source={activeCategory === 'Wallpapers' ? nowklege[selectedIndex].image : skins[selectedIndex].req}
                            style={{
                                width: wallpaperImgSize,
                                height: wallpaperImgSize,
                                borderRadius: wallpaperImgRadius,
                            }}
                            resizeMode={activeCategory === 'Wallpapers' ? "cover" : "contain"}
                        />
                    </ViewShot>
                    {/* Пагінація */}
                    {activeCategory === 'Wallpapers' && (
                        <View style={{
                            flexDirection: 'row',
                            shadowRadius: width * 0.02,
                            position: 'absolute',
                            alignSelf: 'center',
                            shadowColor: '#000',
                            top: height * 0.01,
                            shadowOffset: { width: 0, height: 0 },
                            shadowOpacity: 0.1,
                            elevation: 5,
                            paddingHorizontal: width * 0.01,
                            backgroundColor: '#AD10A3',
                            borderRadius: width * 0.1,
                            paddingVertical: width * 0.014,
                            justifyContent: 'center',
                        }}>
                            {items.map((_, idx) => (
                                <View key={idx} style={{
                                    backgroundColor: idx === selectedIndex ? '#EBDD9F' : '#C1A10D',
                                    width: width * 0.03,
                                    borderRadius: width * 0.1,
                                    opacity: idx === selectedIndex ? 1 : 0.45,
                                    marginHorizontal: width * 0.01,
                                    height: width * 0.03,
                                }} />
                            ))}
                        </View>
                    )}
                </View>
            )}

            {/* Стрілка-кнопка та кнопка дії */}
            <View style={{
                bottom: height * 0.16,
                flexDirection: 'row',
                marginTop: height * 0.03,
                alignItems: 'center',
                alignSelf: 'center',
                position: 'absolute',
                justifyContent: 'space-between',
                width: width * 0.8,
            }}>
                <TouchableOpacity onPress={() => setSelectedIndex((prev) => (prev + items.length - 1) % items.length)}>
                    <Image
                        style={{    width: arrowBtnSize,height: arrowBtnSize,}}
                        resizeMode="contain"
                        source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/swpleft.png')}
                    />
                </TouchableOpacity>
                {activeCategory === 'Wallpapers' ? (
                    <View style={{
                        alignItems: 'center',
                        gap: width * 0.025,
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignSelf: 'center',
                    }}>
                        {[
                            {
                                onPress: handlePreviewSave,
                                icn: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/loawdplr.png'),
                            },
                            {
                                onPress: handlePreviewShare,
                                icn: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/shaodtre.png'),
                            }
                        ].map((btn, idx) => (
                            <TouchableOpacity key={idx} onPress={btn.onPress}>
                                <Image
                                    style={{
                                        height: arrowBtnSize * 1.6,
                                        width: arrowBtnSize * 1.6,
                                    }}
                                    resizeMode="contain"
                                    source={btn.icn}
                                />
                            </TouchableOpacity>
                        ))}
                    </View>
                ) : (
                    <BasicKnopLumartil
                        onPress={async () => {
                            const skin = skins[selectedIndex];
                            if (activeSkinId === skin.id) return;
                            if (purchasedSkins.includes(skin.id)) {
                                await setActiveSkin(skin.id);
                            } else {
                                await buySkin(skin.id);
                            }
                        }}
                        rihyFntCon={skinBtnText}
                        somemrlubstls={{
                            alignSelf: 'center',
                            width: width * 0.5,
                        }}
                        disabled={skinBtnDisabled}
                        isBook={!purchasedSkins.includes(skins[selectedIndex].id)}
                    />
                )}
                <TouchableOpacity
                    onPress={() => setSelectedIndex((prev) => (prev + 1) % items.length)}
                >
                    <Image source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/spriwtgh.png')}
                        style={{  width: arrowBtnSize, height: arrowBtnSize,}}
                        resizeMode="contain"
                    />
                </TouchableOpacity>
            </View>
        </View>
    );
}
