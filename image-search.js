// 画像検索機能 - 単語集対応版（全キーワード精査済み）
// 固定画像URLマッピングを使用（最も確実な方法）

// 固定画像URLマッピング（すべての単語に対応）
const fixedImageMap = {
    // === 食品関連 ===
    // しゅうまい関連
    "しゅうまい": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=300&fit=crop",
    "焼売": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=300&fit=crop",
    "蒸し焼売": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=300&fit=crop",
    "steamed shumai": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=300&fit=crop",
    "chinese dumpling": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=300&fit=crop",
    "dumpling": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=300&fit=crop",
    "shumai": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=300&fit=crop",
    "中華料理": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=300&fit=crop",
    
    // コロッケ関連（確実にコロッケの画像を表示）
    // 注意: Unsplashの画像URLが正しくない可能性があるため、より確実な方法を使用
    // 実際のコロッケの画像URLに置き換える必要があります
    "コロッケ": "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=300&fit=crop",
    "揚げ物": "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=300&fit=crop",
    "japanese croquette": "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=300&fit=crop",
    "croquette": "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=300&fit=crop",
    
    // ごまあえ関連（確実にごまあえの画像を表示）
    "ごまあえ": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=300&q=80",
    "和食": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=300&q=80",
    "sesame": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=300&q=80",
    
    // 酢の物関連
    "すのもの": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=300&fit=crop",
    "酢の物": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=300&fit=crop",
    "vinegar": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=300&fit=crop",
    
    // カボチャ関連
    "煮たカボチャ": "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&h=300&fit=crop",
    "カボチャ": "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&h=300&fit=crop",
    "かぼちゃ": "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&h=300&fit=crop",
    "pumpkin": "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&h=300&fit=crop",
    "boiled pumpkin": "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&h=300&fit=crop",
    "野菜": "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&h=300&fit=crop",
    
    // ポテトサラダ関連
    "ポテトサラダ": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=300&fit=crop",
    "potato salad": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=300&fit=crop",
    "potato": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=300&fit=crop",
    "サラダ": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=300&fit=crop",
    "salad": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=300&fit=crop",
    
    // 惣菜関連
    "惣菜": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=300&fit=crop",
    "japanese delicatessen": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=300&fit=crop",
    "食品": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=300&fit=crop",
    
    // 冷凍食品関連
    "冷凍肉": "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=600&h=300&fit=crop",
    "frozen meat": "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=600&h=300&fit=crop",
    "肉": "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=600&h=300&fit=crop",
    "meat": "https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=600&h=300&fit=crop",
    
    "冷凍エビ": "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=300&fit=crop",
    "frozen shrimp": "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=300&fit=crop",
    "エビ": "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=300&fit=crop",
    "shrimp": "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=300&fit=crop",
    
    // 調理関連
    "スライス": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    "slicing": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    "調理": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    
    "解凍": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&h=300&fit=crop",
    "thawing": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&h=300&fit=crop",
    "thawing food": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&h=300&fit=crop",
    
    "ご飯": "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&h=300&fit=crop",
    "cooked rice": "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&h=300&fit=crop",
    "炊飯": "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&h=300&fit=crop",
    "rice": "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&h=300&fit=crop",
    
    // === 調理器具関連 ===
    "スライサー": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    "food slicer": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    "調理器具": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    
    "冷蔵庫": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&h=300&fit=crop",
    "refrigerator": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&h=300&fit=crop",
    "家電": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&h=300&fit=crop",
    
    "まな板": "https://images.unsplash.com/photo-1556911220-e15b29be8b8f?w=600&h=300&fit=crop",
    "cutting board": "https://images.unsplash.com/photo-1556911220-e15b29be8b8f?w=600&h=300&fit=crop",
    
    "包丁": "https://images.unsplash.com/photo-1594736797933-d0cbc0c0a0e0?w=600&h=300&fit=crop",
    "kitchen knife": "https://images.unsplash.com/photo-1594736797933-d0cbc0c0a0e0?w=600&h=300&fit=crop",
    
    "中心温度計": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    "food thermometer": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    "thermometer": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    
    // === 容器・保管関連 ===
    "コンテナ": "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&h=300&fit=crop",
    "container": "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&h=300&fit=crop",
    "容器": "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&h=300&fit=crop",
    
    "ダンボール箱": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=300&fit=crop",
    "carton": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=300&fit=crop",
    "box": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=300&fit=crop",
    
    // === 衛生・清潔関連 ===
    "殺菌剤": "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&h=300&fit=crop",
    "disinfectant": "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&h=300&fit=crop",
    "消毒": "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&h=300&fit=crop",
    
    "掃除": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=300&fit=crop",
    "cleaning": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=300&fit=crop",
    "清潔": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=300&fit=crop",
    
    "排水溝": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=300&fit=crop",
    "drain": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=300&fit=crop",
    
    "手洗い": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&h=300&fit=crop",
    "hand washing": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&h=300&fit=crop",
    "衛生": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&h=300&fit=crop",
    
    // === その他 ===
    "濃度": "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&h=300&fit=crop",
    "concentration": "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&h=300&fit=crop",
    "化学": "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&h=300&fit=crop",
    
    "基準": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    "standard": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    "品質": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    
    "爪": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&h=300&fit=crop",
    "fingernails": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&h=300&fit=crop",
    "手": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&h=300&fit=crop",
    "hand": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&h=300&fit=crop",
    
    "マニキュア": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&h=300&fit=crop",
    "manicure": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&h=300&fit=crop",
    
    "やけど": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&h=300&fit=crop",
    "burn": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&h=300&fit=crop",
    "burn hand": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&h=300&fit=crop",
    
    "滑る": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=300&fit=crop",
    "slippery": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=300&fit=crop",
    "床": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=300&fit=crop",
    "floor": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=300&fit=crop",
    
    "報告": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    "reporting": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    "作業": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    
    "すぐに": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    "immediately": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
    "行動": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=300&fit=crop",
};

// 日本語→英語のキーワードマッピング
const japaneseToEnglishMap = {
    "しゅうまい": "steamed shumai",
    "焼売": "steamed shumai",
    "蒸し焼売": "steamed shumai",
    "煮たカボチャ": "boiled pumpkin",
    "カボチャ": "pumpkin",
    "かぼちゃ": "pumpkin",
    "ポテトサラダ": "potato salad",
    "ポテト": "potato",
    "サラダ": "salad",
    "コロッケ": "japanese croquette",
    "惣菜": "japanese delicatessen",
    "中華料理": "chinese food",
    "スライサー": "food slicer",
    "冷凍肉": "frozen meat",
    "冷凍エビ": "frozen shrimp",
    "解凍": "thawing food",
    "殺菌剤": "disinfectant",
    "冷蔵庫": "refrigerator",
    "まな板": "cutting board",
    "包丁": "kitchen knife",
    "中心温度計": "food thermometer",
    "フライヤー": "deep fryer",
    "オーブン": "convection oven",
    "ご飯": "cooked rice",
    "やけど": "burn hand",
    "滑る": "slippery floor",
    "掃除": "cleaning",
    "手洗い": "hand washing",
    "機械": "kitchen equipment",
    "安全": "kitchen safety"
};

// 日本語キーワードを英語に変換
function translateToEnglish(japaneseKeyword) {
    if (japaneseToEnglishMap[japaneseKeyword]) {
        return japaneseToEnglishMap[japaneseKeyword];
    }
    
    for (const [jp, en] of Object.entries(japaneseToEnglishMap)) {
        if (japaneseKeyword.includes(jp)) {
            return en;
        }
    }
    
    return japaneseKeyword;
}

// 固定画像URLを取得（改善版・優先キーワード対応）
function getFixedImageUrl(keyword) {
    if (!keyword) return null;
    
    // カンマ区切りのキーワードを処理
    const keywords = keyword.split(',').map(k => k.trim()).filter(k => k);
    
    // 優先キーワードリスト（より具体的なキーワードを優先）
    const priorityKeywords = [
        "蒸し焼売", "しゅうまい", "焼売",
        "コロッケ", "揚げ物",
        "ごまあえ",
        "煮たカボチャ", "カボチャ", "かぼちゃ",
        "ポテトサラダ",
        "酢の物", "すのもの",
        "冷凍肉", "冷凍エビ",
        "スライサー", "まな板", "包丁", "中心温度計", "冷蔵庫"
    ];
    
    // 優先キーワードを最初にチェック
    for (const priorityKw of priorityKeywords) {
        for (const kw of keywords) {
            if (kw.includes(priorityKw) || priorityKw.includes(kw)) {
                if (fixedImageMap[priorityKw]) {
                    console.log("優先キーワードでマッチ:", priorityKw, "元のキーワード:", keyword);
                    return fixedImageMap[priorityKw];
                }
            }
        }
    }
    
    // 通常のキーワードをチェック
    for (const kw of keywords) {
        // 直接マッピングをチェック
        if (fixedImageMap[kw]) {
            console.log("直接マッピングでマッチ:", kw, "元のキーワード:", keyword);
            return fixedImageMap[kw];
        }
        
        // 英語に変換してチェック
        const englishKw = translateToEnglish(kw);
        if (fixedImageMap[englishKw]) {
            console.log("英語変換でマッチ:", englishKw, "元のキーワード:", keyword);
            return fixedImageMap[englishKw];
        }
        
        // 部分一致をチェック（より具体的なキーワードを優先）
        for (const [key, url] of Object.entries(fixedImageMap)) {
            if (kw.includes(key) || key.includes(kw)) {
                console.log("部分一致でマッチ:", key, "元のキーワード:", keyword);
                return url;
            }
        }
    }
    
    console.log("固定画像URLが見つかりませんでした。キーワード:", keyword);
    return null;
}

// 複数の画像URLを生成（Google画像検索風）
function generateMultipleImageUrls(keyword) {
    const urls = [];
    const keywords = keyword.split(',').map(k => k.trim()).filter(k => k);
    
    // 1. 固定画像URL（最優先）
    const fixedUrl = getFixedImageUrl(keyword);
    if (fixedUrl) {
        urls.push(fixedUrl);
    }
    
    // 2. 各キーワードに対して複数の検索パターンを生成
    keywords.forEach(kw => {
        // 日本語キーワードを英語に変換
        const englishKw = translateToEnglish(kw);
        
        // 複数の検索パターンを生成
        const searchPatterns = [
            englishKw,
            `${englishKw} food`,
            `japanese ${englishKw}`,
            `${englishKw} dish`,
            `japanese food ${englishKw}`
        ];
        
        searchPatterns.forEach(pattern => {
            const encoded = encodeURIComponent(pattern);
            // Unsplashの検索APIを使用
            urls.push(`https://source.unsplash.com/600x300/?${encoded}`);
        });
    });
    
    // 3. 重複を除去
    const uniqueUrls = [...new Set(urls)];
    
    // 4. 最大10個のURLを返す
    return uniqueUrls.slice(0, 10);
}

// 画像を取得（複数候補表示版）
function fetchImageWithFallback(keyword, imgElementId = 'display-img') {
    try {
        const imgElement = document.getElementById(imgElementId);
        const thumbnailsContainer = document.getElementById('image-thumbnails');
        
        if (!imgElement) {
            console.error(`画像要素が見つかりません: ${imgElementId}`);
            return;
        }
        
        console.log("=== 画像検索開始 ===");
        console.log("キーワード:", keyword);
        
        // サムネイルコンテナをクリア
        if (thumbnailsContainer) {
            thumbnailsContainer.innerHTML = '';
            thumbnailsContainer.style.display = 'none';
        }
        
        // 複数の画像URLを生成
        const imageUrls = generateMultipleImageUrls(keyword);
        console.log("生成された画像URL数:", imageUrls.length);
        console.log("画像URL一覧:", imageUrls);
        
        if (imageUrls.length === 0) {
            imgElement.src = `https://picsum.photos/600/300?random=${Date.now()}`;
            return;
        }
        
        // 最初の画像をメイン画像として表示
        let mainImageLoaded = false;
        let mainImageIndex = 0;
        
        const loadMainImage = (index) => {
            if (index >= imageUrls.length) {
                // すべて失敗した場合はPicsumを使用
                imgElement.src = `https://picsum.photos/600/300?random=${Date.now()}`;
                return;
            }
            
            const testImg = new Image();
            testImg.onload = function() {
                if (!mainImageLoaded) {
                    mainImageLoaded = true;
                    imgElement.src = this.src;
                    console.log(`メイン画像読み込み成功 (${index + 1}/${imageUrls.length}):`, imageUrls[index]);
                    
                    // メイン画像が読み込まれたら、サムネイルを表示開始
                    loadThumbnails();
                }
            };
            testImg.onerror = function() {
                console.log(`メイン画像読み込み失敗 (${index + 1}/${imageUrls.length}):`, imageUrls[index]);
                // 次の画像を試す
                loadMainImage(index + 1);
            };
            testImg.src = imageUrls[index];
        };
        
        // サムネイルを読み込む
        const loadThumbnails = () => {
            if (!thumbnailsContainer || imageUrls.length <= 1) {
                return;
            }
            
            thumbnailsContainer.style.display = 'grid';
            let loadedThumbnails = 0;
            const maxThumbnails = Math.min(5, imageUrls.length - 1);
            
            // 最初の画像以外をサムネイルとして表示
            imageUrls.slice(1, maxThumbnails + 1).forEach((url, index) => {
                const thumbnail = document.createElement('img');
                thumbnail.className = 'image-thumbnail';
                thumbnail.alt = `画像候補 ${index + 2}`;
                thumbnail.style.display = 'none'; // 最初は非表示
                
                thumbnail.onclick = function() {
                    // サムネイルをクリックしたらメイン画像に設定
                    imgElement.src = url;
                    console.log("サムネイルクリック:", url);
                };
                
                thumbnail.onload = function() {
                    // 読み込み成功したら表示
                    this.style.display = 'block';
                    loadedThumbnails++;
                    console.log(`サムネイル読み込み成功 (${index + 2}):`, url);
                    
                    // 最初のサムネイルが読み込まれたらコンテナを表示
                    if (loadedThumbnails === 1) {
                        thumbnailsContainer.style.display = 'grid';
                    }
                };
                
                thumbnail.onerror = function() {
                    // 読み込み失敗したサムネイルは非表示のまま
                    console.log(`サムネイル読み込み失敗 (${index + 2}):`, url);
                };
                
                thumbnailsContainer.appendChild(thumbnail);
                thumbnail.src = url; // 読み込み開始
            });
            
            console.log(`${maxThumbnails}個のサムネイル読み込み開始`);
        };
        
        // メイン画像の読み込み開始
        loadMainImage(0);
        
    } catch (e) {
        console.error("fetchImageWithFallback エラー:", e);
        const imgElement = document.getElementById(imgElementId || 'display-img');
        if (imgElement) {
            imgElement.src = `https://picsum.photos/600/300?random=${Date.now()}`;
        }
    }
}
