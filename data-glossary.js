// AWS用語集・チートシート
window.GLOSSARY_DATA = [
  // コンピューティング
  { term: 'EC2', category: 'コンピューティング', short: '仮想サーバー', desc: 'Elastic Compute Cloud。仮想マシン(インスタンス)を必要な時に必要な分だけ起動できる。多様なインスタンスタイプ(汎用t/m、コンピュート最適化c、メモリ最適化r、ストレージ最適化i/d、高速コンピューティングg/p)。' },
  { term: 'Lambda', category: 'コンピューティング', short: 'サーバーレス関数', desc: 'コードをアップロードするだけで実行可能。最大15分実行、128MB〜10GBメモリ。多数のイベントソース(S3、API GW、EventBridge等)から起動可能。料金は実行時間とリクエスト数。' },
  { term: 'ECS', category: 'コンピューティング', short: 'コンテナサービス', desc: 'Elastic Container Service。AWS独自のコンテナオーケストレーター。タスク定義でコンテナ構成、EC2またはFargateで実行。' },
  { term: 'EKS', category: 'コンピューティング', short: 'マネージドK8s', desc: 'Elastic Kubernetes Service。マネージドなKubernetesクラスター。コントロールプレーンはAWS管理。ノードはEC2またはFargate。' },
  { term: 'Fargate', category: 'コンピューティング', short: 'サーバーレスコンテナ', desc: 'EC2インスタンスを管理せずにコンテナを実行できる。ECS・EKSのどちらでも利用可能。タスクごとに課金。' },
  { term: 'Elastic Beanstalk', category: 'コンピューティング', short: 'PaaS', desc: 'コードをアップロードするだけでアプリ実行環境(EC2+ELB+Auto Scaling)を自動構築するPaaS。背後で動くリソースは引き続き制御可能。' },
  { term: 'Lightsail', category: 'コンピューティング', short: '簡易VPS', desc: '固定料金の簡易VPS。小規模Webサイトや個人プロジェクト向け。EC2より単純化された構成。' },
  { term: 'Outposts', category: 'コンピューティング', short: 'オンプレAWSラック', desc: 'AWSサービスをオンプレデータセンターで実行するラック。低遅延、データレジデンシー要件、レガシー連携用途。' },

  // ストレージ
  { term: 'S3', category: 'ストレージ', short: 'オブジェクトストレージ', desc: 'Simple Storage Service。耐久性99.999999999%(11 nines)。バケット単位で管理。バージョニング、ライフサイクル、レプリケーション、暗号化、署名付きURL対応。' },
  { term: 'S3 Glacier', category: 'ストレージ', short: 'アーカイブストレージ', desc: '長期保管用低コストストレージ。Instant Retrieval(即時)、Flexible Retrieval(数分〜時間)、Deep Archive(最安、12時間〜)。' },
  { term: 'EBS', category: 'ストレージ', short: 'EC2ブロックストレージ', desc: 'Elastic Block Store。EC2にアタッチするブロックストレージ。同一AZ内のみ。gp3/gp2(汎用SSD)、io1/io2(高IOPS)、st1/sc1(HDD)。スナップショットはS3保存。' },
  { term: 'EFS', category: 'ストレージ', short: 'NFS共有ストレージ', desc: 'Elastic File System。Linux NFS互換、複数EC2から同時マウント可能。自動スケーリング。マルチAZ。' },
  { term: 'FSx', category: 'ストレージ', short: '特殊用途ファイルシステム', desc: 'FSx for Windows(SMB、Active Directory連携)、FSx for Lustre(HPC・MLの高性能用)、FSx for NetApp ONTAP、FSx for OpenZFS。' },
  { term: 'Storage Gateway', category: 'ストレージ', short: 'オンプレ⇔AWS連携', desc: 'オンプレからAWSストレージへのハイブリッドアクセス。File Gateway(NFS/SMB→S3)、Volume Gateway(iSCSI→EBSスナップショット)、Tape Gateway(仮想テープ→S3/Glacier)。' },

  // データベース
  { term: 'RDS', category: 'データベース', short: 'マネージドRDB', desc: 'Relational Database Service。MySQL、PostgreSQL、MariaDB、Oracle、SQL Server、Aurora対応。Multi-AZでHA、リードレプリカで読み取り分散、自動バックアップ、自動マイナーバージョンアップグレード。' },
  { term: 'Aurora', category: 'データベース', short: 'AWS独自RDB', desc: 'MySQL/PostgreSQL互換、最大15リードレプリカ、3AZに6コピー自動保存、高速フェイルオーバー。Serverless v2でオートスケール、Global Databaseで1秒未満クロスリージョンレプリ。' },
  { term: 'DynamoDB', category: 'データベース', short: 'マネージドNoSQL', desc: 'キーバリュー&ドキュメントNoSQL。ミリ秒応答、無制限スケール。DAX(マイクロ秒キャッシュ)、Streams(変更検知)、Global Tables(マルチリージョン)、TTL(自動削除)。' },
  { term: 'ElastiCache', category: 'データベース', short: 'マネージドキャッシュ', desc: 'Redis(永続化可、Pub/Sub、複雑データ型)とMemcached(シンプル、マルチスレッド)。データベース負荷軽減、セッション管理、リーダーボード等に利用。' },
  { term: 'Redshift', category: 'データベース', short: 'データウェアハウス', desc: 'PB級の列指向DWH。BIや分析向け。Spectrumでs3への直接クエリ。RA3ノードでコンピュートとストレージ分離。' },
  { term: 'Neptune', category: 'データベース', short: 'グラフDB', desc: 'マネージドグラフDB。ソーシャルネットワーク分析、不正検知、レコメンド等。Gremlin/SPARQL対応。' },
  { term: 'DocumentDB', category: 'データベース', short: 'MongoDB互換', desc: 'MongoDB互換のマネージドドキュメントDB。' },
  { term: 'Athena', category: 'データベース', short: 'S3への直接SQL', desc: 'サーバーレスでS3上のデータにSQLクエリ。Glueデータカタログ連携。スキャンしたデータ量で課金。' },

  // ネットワーク
  { term: 'VPC', category: 'ネットワーク', short: '仮想プライベートクラウド', desc: 'AWS上の論理的に分離された仮想ネットワーク。/16〜/28のCIDR。サブネット、ルートテーブル、IGW、NAT、SG、NACL等で構成。' },
  { term: 'Route 53', category: 'ネットワーク', short: 'マネージドDNS', desc: 'グローバルDNSサービス。ルーティングポリシー(シンプル、加重、レイテンシ、フェイルオーバー、地理的、地理的近接、複数値回答)。ドメイン登録・ヘルスチェック対応。' },
  { term: 'CloudFront', category: 'ネットワーク', short: 'グローバルCDN', desc: '世界中のエッジロケーションからコンテンツをキャッシュ配信。署名付きURL/Cookie、地理制限、OAC、Lambda@Edge/CloudFront Functionsでエッジ処理。' },
  { term: 'Direct Connect', category: 'ネットワーク', short: '専用線接続', desc: 'オンプレとAWS間の物理専用線。低遅延、高帯域、安定。VPNより高コスト・長期契約必要。Direct Connect Gatewayで複数リージョン・VPC接続。' },
  { term: 'Transit Gateway', category: 'ネットワーク', short: 'ネットワークハブ', desc: '複数VPC、VPN、Direct Connectをハブ&スポーク型で集約。VPCピアリングと違い推移的接続可能。' },
  { term: 'API Gateway', category: 'ネットワーク', short: 'APIエンドポイント', desc: 'REST/HTTP/WebSocket API。認証(Cognito、Lambda Authorizer、IAM)、スロットリング、キャッシュ、ステージ管理、カスタムドメイン対応。' },
  { term: 'NAT Gateway', category: 'ネットワーク', short: 'プライベート用NAT', desc: 'プライベートサブネットからのアウトバウンド通信を提供。マネージド、高可用性、自動スケール。パブリックサブネットに配置必要。' },
  { term: 'Global Accelerator', category: 'ネットワーク', short: 'グローバル高速化', desc: 'AWSバックボーン経由で非HTTP(TCP/UDP)を高速化。固定Anycast IP2つ提供。ゲーム、IoT、音声、HFT等向け。' },

  // セキュリティ
  { term: 'IAM', category: 'セキュリティ', short: 'アクセス管理', desc: 'Identity and Access Management。ユーザー、グループ、ロール、ポリシー(JSON)でアクセス制御。最小権限の原則。MFA対応。グローバルサービス(リージョン無関係)。' },
  { term: 'IAM Identity Center', category: 'セキュリティ', short: 'マルチアカウントSSO', desc: '旧AWS SSO。複数AWSアカウント・SaaSへのSSO。Permission Setsで権限テンプレート、外部IdP(Azure AD等)連携。' },
  { term: 'KMS', category: 'セキュリティ', short: '暗号化鍵管理', desc: 'Key Management Service。エンベロープ暗号化、CMK/カスタマー管理キー/AWS管理キー、自動ローテーション。S3/EBS/RDS等多数のサービスと統合。' },
  { term: 'CloudHSM', category: 'セキュリティ', short: '専用HSM', desc: '専用ハードウェアセキュリティモジュール。FIPS 140-2 Level 3。KMSより厳しい規制要件向け。鍵はユーザー専有。' },
  { term: 'Cognito', category: 'セキュリティ', short: 'アプリ認証', desc: 'User Pools(ユーザーサインアップ/サインイン、SAML/OIDC連携)、Identity Pools(AWSリソースへの一時クレデンシャル発行)。' },
  { term: 'GuardDuty', category: 'セキュリティ', short: '脅威検知', desc: '機械学習でCloudTrail・VPCフローログ・DNSログを分析し、不正アクセス、暗号通貨マイニング、データ漏洩等を検知。' },
  { term: 'Inspector', category: 'セキュリティ', short: '脆弱性スキャン', desc: 'EC2、ECR(コンテナイメージ)、Lambdaの脆弱性継続スキャン。CVE評価、ネットワーク到達性分析。' },
  { term: 'Macie', category: 'セキュリティ', short: '機密データ検出', desc: '機械学習でS3内のPII(氏名・住所・カード番号等)、PHI、機密データを発見・分類。' },
  { term: 'Shield', category: 'セキュリティ', short: 'DDoS対策', desc: 'Shield Standard(無料、L3/L4)、Shield Advanced(L7、24/7 DRT、コスト保護、$3000/月)。' },
  { term: 'WAF', category: 'セキュリティ', short: 'Webアプリ防御', desc: 'L7(HTTP/HTTPS)レイヤーでSQLi、XSS、bot等から保護。マネージドルール(AWS/サードパーティ)、レート制限。CloudFront/ALB/API GW/AppSyncに適用。' },
  { term: 'Secrets Manager', category: 'セキュリティ', short: '認証情報管理', desc: 'パスワード、APIキー、DB認証情報の安全な保管・自動ローテーション。RDS/Redshift/DocumentDBと統合。' },

  // 監視・運用
  { term: 'CloudWatch', category: '監視・運用', short: '統合監視', desc: 'メトリクス、ログ、アラーム、ダッシュボード、イベント、Synthetics、X-Ray統合。カスタムメトリクス対応。Logs Insightsでログクエリ。' },
  { term: 'CloudTrail', category: '監視・運用', short: 'API監査', desc: 'AWS API呼び出し履歴の記録。管理イベント(無料、90日)、データイベント(有料、S3/Lambda等)、Insightsイベント(異常検知)。Organizations統合可。' },
  { term: 'Config', category: '監視・運用', short: '構成管理', desc: 'リソースの設定変更履歴、コンプライアンスルール評価、修復アクション。Conformance Packsで複数ルール一括適用。Organizations統合可。' },
  { term: 'X-Ray', category: '監視・運用', short: '分散トレーシング', desc: 'マイクロサービス間のリクエスト追跡、レイテンシ分析、エラー特定。' },
  { term: 'Systems Manager', category: '監視・運用', short: '運用統合', desc: 'Session Manager(SSH不要のシェル)、Parameter Store(設定値管理)、Patch Manager、Run Command、Automation、State Manager、OpsCenter。' },
  { term: 'Trusted Advisor', category: '監視・運用', short: '最適化提言', desc: '5カテゴリ(コスト最適化、セキュリティ、耐障害性、パフォーマンス、サービス制限)で改善提言。Business以上で全チェック利用可。' },

  // メッセージング・統合
  { term: 'SQS', category: 'メッセージング', short: 'キューサービス', desc: 'Simple Queue Service。標準(順序保証なし、ほぼ無制限スループット)とFIFO(順序保証、300TPS/3000TPSバッチ)。可視性タイムアウト、デッドレターキュー、ロングポーリング。' },
  { term: 'SNS', category: 'メッセージング', short: 'Pub/Sub通知', desc: 'Simple Notification Service。トピックに発行→複数サブスクライバー(SQS、Lambda、Email、SMS、HTTP)に配信。Fan-outパターン、メッセージフィルタリング。' },
  { term: 'EventBridge', category: 'メッセージング', short: 'イベントバス', desc: '旧CloudWatch Events拡張。AWSサービス、SaaS(Datadog、Zendesk等)、カスタムアプリのイベントをルーティング。スケジュール実行(cron)、スキーマレジストリ。' },
  { term: 'Step Functions', category: 'メッセージング', short: 'ワークフロー', desc: 'JSONベースのステートマシンでワークフロー定義。Standard(最大1年、$0.025/1000遷移)とExpress(最大5分、高頻度)。並列、分岐、リトライ、待機可能。' },
  { term: 'Kinesis', category: 'メッセージング', short: 'リアルタイムストリーム', desc: 'Data Streams(汎用ストリーム、シャード単位)、Firehose(S3/Redshift/OpenSearch自動配信)、Data Analytics(ストリームSQL/Flink)、Video Streams。' },

  // 移行・分析
  { term: 'DMS', category: '移行', short: 'DB移行', desc: 'Database Migration Service。同種・異種DB間移行。SCT(Schema Conversion Tool)併用でスキーマ変換。継続レプリケーション可。' },
  { term: 'AWS MGN', category: '移行', short: 'サーバー移行', desc: 'Application Migration Service(旧CloudEndure)。継続的ブロックレベルレプリケーションでオンプレ→EC2移行。カットオーバー時間最小化。' },
  { term: 'DataSync', category: '移行', short: 'データ転送', desc: 'オンプレ⇔AWS、AWS間のファイル転送。NFS/SMB/HDFS/S3/EFS/FSx対応。高速、暗号化、スケジューリング。' },
  { term: 'Snow Family', category: '移行', short: '物理デバイス転送', desc: 'Snowcone(8TB、エッジ処理)、Snowball Edge SO(80TB)、Snowball Edge CO(42TB+GPU)、Snowmobile(100PB、トラック)。' },
  { term: 'Glue', category: '分析', short: 'サーバーレスETL', desc: 'クローラーでスキーマ自動検出、データカタログ、ETLジョブ(Spark/Python)、DataBrew(GUI前処理)、Glue Studio(視覚的ETL)。' },
  { term: 'EMR', category: '分析', short: 'マネージドHadoop', desc: 'Elastic MapReduce。Hadoop、Spark、Hive、Presto、HBase等のクラスタをマネージド提供。EMR Serverless、EMR on EKS。' },
  { term: 'QuickSight', category: '分析', short: 'BIツール', desc: 'サーバーレスBI。SPICE(高速インメモリエンジン)、ML Insights、埋め込み分析、Q(自然言語クエリ)。' },

  // ML・AI
  { term: 'SageMaker', category: 'ML・AI', short: '統合MLプラットフォーム', desc: 'モデル構築・訓練・デプロイ統合環境。Studio(IDE)、Autopilot(AutoML)、Ground Truth(ラベリング)、JumpStart(事前構築モデル)、Pipelines(MLOps)。' },
  { term: 'Bedrock', category: 'ML・AI', short: '基盤モデルAPI', desc: '複数の基盤モデル(Anthropic Claude、Meta Llama、AI21、Cohere、Mistral、Amazon Titan等)を統一APIで利用。Knowledge Bases、Agents、Guardrails。' },
  { term: 'Comprehend', category: 'ML・AI', short: 'NLP', desc: 'エンティティ抽出、感情分析、言語検出、トピックモデリング、PII検出。日本語対応。' },
  { term: 'Rekognition', category: 'ML・AI', short: '画像・動画分析', desc: '顔検出・分析、物体・シーン検出、不適切コンテンツ検出、テキスト抽出、有名人認識、カスタムラベル。' },
  { term: 'Textract', category: 'ML・AI', short: '文書OCR', desc: '帳票・請求書・身分証明書からテキスト・テーブル・フォームを抽出。手書き文字対応。' },
  { term: 'Polly', category: 'ML・AI', short: '音声合成', desc: 'テキストを自然な音声に変換。多言語、ニューラルボイス、SSML対応。' },
  { term: 'Transcribe', category: 'ML・AI', short: '音声→テキスト', desc: '音声ファイル・ストリームの文字起こし。話者分離、リアルタイム、Medical/Call Analytics特化版あり。' },

  // 管理・ガバナンス
  { term: 'Organizations', category: '管理', short: 'マルチアカウント管理', desc: '複数AWSアカウントを統合管理。OU、SCP、一括請求、RI/SP共有。AllFeatures推奨。' },
  { term: 'Control Tower', category: '管理', short: 'マルチアカウント自動構築', desc: 'Landing Zone自動構築、Guardrails(予防的SCP+発見的Config)、Account Factory(標準アカウント発行)、AFT(Terraform連携)。' },
  { term: 'CloudFormation', category: '管理', short: 'IaC(AWS純正)', desc: 'JSON/YAMLテンプレートでAWSリソースをコード管理。スタック、ChangeSet、StackSets(複数アカウント・リージョン)、ドリフト検出。' },
  { term: 'CDK', category: '管理', short: 'IaC(プログラミング言語)', desc: 'Cloud Development Kit。TypeScript/Python/Java/Go等でインフラ定義→CloudFormationテンプレ生成。コンストラクトで再利用性。' },
  { term: 'Service Catalog', category: '管理', short: '承認済みリソースカタログ', desc: '組織で承認されたIaC製品をエンドユーザーに提供。CloudFormation/Terraformテンプレートをカタログ化。' },
  { term: 'License Manager', category: '管理', short: 'ライセンス管理', desc: 'BYOL(Bring Your Own License)、Microsoft/Oracle等のライセンス追跡。' },
  { term: 'RAM', category: '管理', short: 'リソース共有', desc: 'Resource Access Manager。VPCサブネット、Transit Gateway、Route 53解決ルール等を他アカウントと共有。' },

  // コスト
  { term: 'Cost Explorer', category: 'コスト', short: 'コスト可視化', desc: 'コスト・使用状況を可視化、12ヶ月予測、Rightsizing提言、Savings Plans推奨。' },
  { term: 'Budgets', category: 'コスト', short: '予算アラート', desc: 'コスト・使用量・RI/SP利用率・カバレッジに予算設定、SNS通知。Budgets Actionsで自動制御可。' },
  { term: 'Savings Plans', category: 'コスト', short: 'コミット割引', desc: 'Compute SP(柔軟、EC2/Lambda/Fargate、最大66%引)、EC2 Instance SP(特定ファミリー固定、最大72%引)、SageMaker SP。1〜3年コミット。' },
  { term: 'リザーブドインスタンス', category: 'コスト', short: 'EC2予約割引', desc: '1〜3年予約で最大72%引。Standard(変更不可)、Convertible(ファミリー変更可)。EC2/RDS/ElastiCache/OpenSearch/Redshift対応。' },
  { term: 'Compute Optimizer', category: 'コスト', short: '機械学習最適化', desc: 'EC2/EBS/Lambda/Auto Scalingの最適化提言。機械学習で過去使用パターンから分析。' }
];

window.GLOSSARY_CATEGORIES = [
  'すべて', 'コンピューティング', 'ストレージ', 'データベース', 'ネットワーク',
  'セキュリティ', '監視・運用', 'メッセージング', '移行', '分析', 'ML・AI', '管理', 'コスト'
];
