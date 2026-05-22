// AWSカテゴリ別解説データ
window.CATEGORIES_DATA = {
  CLF: [
    {
      id: 'clf-cloud',
      icon: '☁️',
      title: 'クラウドの概念',
      summary: 'クラウドコンピューティングの基本、メリット、デプロイモデルを理解します。',
      sections: [
        {
          heading: 'クラウドコンピューティングとは',
          body: 'インターネット経由でコンピューティングリソース（サーバー、ストレージ、データベース、ネットワーク、ソフトウェアなど）をオンデマンドで提供するモデルです。利用した分だけ料金を支払う従量課金制が基本です。'
        },
        {
          heading: 'クラウドの6つのメリット',
          body: '①初期投資不要(CAPEX→OPEX)、②規模の経済による低価格、③キャパシティ予測不要、④スピードと俊敏性、⑤データセンター運用・保守からの解放、⑥数分で世界中にデプロイ可能。'
        },
        {
          heading: 'デプロイモデル',
          body: 'クラウド(全てクラウド上)、ハイブリッド(オンプレ＋クラウド)、オンプレミス(プライベートクラウド)の3種類があります。'
        },
        {
          heading: 'サービスモデル',
          body: 'IaaS(EC2など、インフラ提供)、PaaS(Elastic Beanstalkなど、プラットフォーム提供)、SaaS(完成したアプリケーション)。'
        }
      ],
      keywords: ['従量課金', '弾力性', 'スケーラビリティ', '高可用性', 'アジリティ']
    },
    {
      id: 'clf-global',
      icon: '🌐',
      title: 'AWSグローバルインフラ',
      summary: 'リージョン、AZ、エッジロケーションの概念と選択基準を学びます。',
      sections: [
        {
          heading: 'リージョン',
          body: '世界中の地理的に独立した場所にAWSのデータセンター群が配置されています。リージョンを選ぶ際は、①法令・コンプライアンス、②ユーザーとの近さ(レイテンシー)、③利用可能なサービス、④料金、を考慮します。'
        },
        {
          heading: 'アベイラビリティーゾーン(AZ)',
          body: '1つのリージョン内に複数(通常3つ以上)あり、物理的に分離されたデータセンターです。AZ間は高速な専用ネットワークで接続されています。複数AZにシステムを分散させることで高可用性を実現します。'
        },
        {
          heading: 'エッジロケーション',
          body: 'CloudFront(CDN)などが使う、世界中に分散されたキャッシュサーバー拠点。リージョンより遥かに多く、ユーザーに最も近い場所からコンテンツを配信します。'
        }
      ],
      keywords: ['リージョン', 'AZ', 'エッジロケーション', 'CloudFront', 'マルチAZ']
    },
    {
      id: 'clf-iam',
      icon: '🔐',
      title: 'セキュリティとIAM',
      summary: 'AWSのセキュリティモデルと、アクセス管理の基本を押さえます。',
      sections: [
        {
          heading: '責任共有モデル',
          body: 'AWSは「クラウドのセキュリティ」(物理、ハードウェア、ハイパーバイザーまで)を担当。利用者は「クラウド内のセキュリティ」(OS、ネットワーク設定、データ、IAMなど)を担当します。'
        },
        {
          heading: 'IAMの構成要素',
          body: 'ユーザー(個人)、グループ(ユーザーの集まり)、ロール(一時的な権限、サービスやEC2に付与)、ポリシー(JSON形式の権限定義)。最小権限の原則(必要最低限の権限のみ付与)が基本です。'
        },
        {
          heading: 'ルートユーザーの扱い',
          body: 'AWSアカウント作成時のメールアドレスでログインするユーザー。全権限を持つため、MFA(多要素認証)を必ず有効化し、日常作業では使用せず、IAMユーザーを作成して使います。'
        },
        {
          heading: '主要セキュリティサービス',
          body: 'GuardDuty(脅威検知)、Inspector(脆弱性診断)、Shield(DDoS対策、Standardは無料)、WAF(Webアプリ攻撃対策)、Macie(個人情報検出)、KMS(暗号化キー管理)、Secrets Manager(認証情報管理)。'
        }
      ],
      keywords: ['IAM', 'MFA', 'ルートユーザー', '責任共有モデル', '最小権限']
    },
    {
      id: 'clf-pricing',
      icon: '💰',
      title: '料金とサポート',
      summary: 'AWSの料金体系、コスト管理ツール、サポートプランを理解します。',
      sections: [
        {
          heading: '料金の3原則',
          body: '①コンピューティング使用量、②ストレージ使用量、③データ転送量(リージョン外への送信、受信は無料が多い)。リージョン内通信や受信は基本無料です。'
        },
        {
          heading: 'EC2の購入オプション',
          body: 'オンデマンド(都度払い)、リザーブドインスタンス(1〜3年予約で最大72%割引)、Savings Plans(コミット量で割引)、スポット(最大90%割引、中断あり)、Dedicated Host(専有ハードウェア)。'
        },
        {
          heading: 'コスト管理ツール',
          body: 'Cost Explorer(コスト可視化・予測)、Budgets(予算アラート)、Cost & Usage Report(詳細レポート)、Trusted Advisor(コスト最適化提言)、Pricing Calculator(事前見積もり)。'
        },
        {
          heading: 'サポートプラン',
          body: 'Basic(無料)、Developer(営業時間内メール)、Business(24時間電話・チャット、TAMなし)、Enterprise On-Ramp(技術スタッフ)、Enterprise(専任TAM、最速15分応答)。'
        }
      ],
      keywords: ['オンデマンド', 'リザーブド', 'スポット', 'Savings Plans', 'Trusted Advisor']
    },
    {
      id: 'clf-compute',
      icon: '⚙️',
      title: '基本サービス',
      summary: 'EC2、S3、RDS、Lambdaなど代表的なサービスの概要を把握します。',
      sections: [
        {
          heading: 'コンピューティング',
          body: 'EC2(仮想サーバー)、Lambda(サーバーレス関数)、ECS/EKS(コンテナ)、Fargate(サーバーレスコンテナ)、Lightsail(簡易VPS)、Elastic Beanstalk(PaaS)。'
        },
        {
          heading: 'ストレージ',
          body: 'S3(オブジェクトストレージ、無制限)、EBS(EC2にアタッチするブロックストレージ)、EFS(複数EC2で共有可能なファイルストレージ、Linux向け)、FSx(Windows・Lustre向け)、Storage Gateway(オンプレとの連携)。'
        },
        {
          heading: 'データベース',
          body: 'RDS(マネージドRDB、MySQL/PostgreSQL/Oracle/SQL Server/MariaDB/Aurora)、DynamoDB(NoSQL、ミリ秒応答)、ElastiCache(Redis/Memcached)、Redshift(データウェアハウス)、DocumentDB(MongoDB互換)。'
        },
        {
          heading: 'ネットワーク',
          body: 'VPC(仮想ネットワーク)、Route 53(DNS)、CloudFront(CDN)、API Gateway(APIエンドポイント)、Direct Connect(専用線)、Transit Gateway(複数VPC接続のハブ)。'
        }
      ],
      keywords: ['EC2', 'S3', 'RDS', 'Lambda', 'VPC']
    }
  ],

  SAA: [
    {
      id: 'saa-design',
      icon: '🏗️',
      title: '高可用性アーキテクチャ設計',
      summary: '可用性・耐障害性を備えたシステム設計の原則を学びます。',
      sections: [
        {
          heading: 'マルチAZ構成',
          body: 'RDS Multi-AZは同期レプリケーションでフェイルオーバー(リードレプリカは非同期で読み取り分散用、用途が異なる)。EC2は複数AZに配置しELBで分散。Auto Scalingも複数AZ対象に設定。'
        },
        {
          heading: 'ELB(Elastic Load Balancer)',
          body: 'ALB(L7、HTTP/HTTPS、パスベースルーティング、Lambdaターゲット可)、NLB(L4、超低レイテンシ、固定IP、TCP/UDP)、GLB(サードパーティアプライアンス用)、CLB(旧世代、原則使わない)。'
        },
        {
          heading: 'Auto Scaling',
          body: '需要に応じてEC2台数を自動増減。ターゲット追跡(CPU使用率50%維持など)、シンプル/ステップ(閾値で増減)、スケジュール(時刻指定)。ライフサイクルフックでカスタム処理可。'
        },
        {
          heading: '災害復旧(DR)戦略',
          body: 'Backup & Restore(最安、RTO数時間)、Pilot Light(コア部分のみ起動)、Warm Standby(縮小版を常時稼働)、Multi-Site Active/Active(最高速だが高コスト)。RTO/RPO要件で選択。'
        }
      ],
      keywords: ['Multi-AZ', 'ALB', 'NLB', 'Auto Scaling', 'RTO/RPO']
    },
    {
      id: 'saa-storage',
      icon: '💾',
      title: 'ストレージ設計',
      summary: 'S3ストレージクラスとEBSボリュームタイプの使い分けを習得します。',
      sections: [
        {
          heading: 'S3ストレージクラス',
          body: 'Standard(高頻度)、Intelligent-Tiering(自動階層化)、Standard-IA(低頻度、最低30日)、One Zone-IA(単一AZ)、Glacier Instant Retrieval(即時取得可・アーカイブ)、Glacier Flexible Retrieval(分〜時間)、Glacier Deep Archive(最安、12時間)。'
        },
        {
          heading: 'S3の機能',
          body: 'バージョニング、ライフサイクル(自動でクラス移行・削除)、レプリケーション(CRR/SRR)、暗号化(SSE-S3/KMS/C)、署名付きURL、Transfer Acceleration(高速アップロード)、S3 Select(SQLクエリ)。'
        },
        {
          heading: 'EBSボリュームタイプ',
          body: 'gp3/gp2(汎用SSD、ほとんどの用途)、io2/io1(プロビジョンドIOPS、DB等の高性能要件)、st1(スループット最適化HDD、ビッグデータ)、sc1(低コストHDD、コールド)。スナップショットはS3に保存される。'
        },
        {
          heading: 'EFS vs FSx vs EBS',
          body: 'EBSは単一EC2アタッチ(同一AZ)、EFSは複数EC2から同時マウント(Linux/NFS)、FSx for WindowsはWindows向けSMB、FSx for Lustreは高性能HPC向け。'
        }
      ],
      keywords: ['S3ストレージクラス', 'ライフサイクル', 'EBS', 'EFS', 'FSx']
    },
    {
      id: 'saa-network',
      icon: '🔗',
      title: 'VPCとネットワーク設計',
      summary: 'VPC、サブネット、ルーティング、接続オプションを設計できるようになります。',
      sections: [
        {
          heading: 'VPCの基本構成',
          body: 'VPC(独立した仮想ネットワーク、/16〜/28のCIDR)、サブネット(AZ内に作成、パブリック/プライベート)、ルートテーブル(経路定義)、IGW(インターネット接続)、NAT Gateway(プライベートからのアウトバウンド)。'
        },
        {
          heading: 'セキュリティグループ vs NACL',
          body: 'SG: ステートフル、許可ルールのみ、ENIに適用、戻りトラフィック自動許可。NACL: ステートレス、許可・拒否両方、サブネット単位、明示的に戻りも許可必要。基本はSGで制御、NACLは補助。'
        },
        {
          heading: 'VPC間・オンプレ接続',
          body: 'VPCピアリング(1対1、推移的接続不可)、Transit Gateway(ハブ&スポーク、複数VPC統合)、VPN(暗号化、安価だが遅め)、Direct Connect(専用線、低遅延・高帯域)、PrivateLink(VPC Endpoint経由、特定サービス向け)。'
        },
        {
          heading: 'VPCエンドポイント',
          body: 'Gateway型(S3・DynamoDB専用、無料)とInterface型(その他AWSサービス、ENI経由、有料)。VPC内からインターネットを経由せずAWSサービスにアクセス。'
        }
      ],
      keywords: ['VPC', 'NAT Gateway', 'セキュリティグループ', 'Transit Gateway', 'VPCエンドポイント']
    },
    {
      id: 'saa-db',
      icon: '🗄️',
      title: 'データベース選定',
      summary: 'ワークロードに応じたデータベースサービスの選択基準を学びます。',
      sections: [
        {
          heading: 'RDS vs Aurora',
          body: 'RDS: 標準的なマネージドRDB、Multi-AZでHA。Aurora: AWS独自RDB、MySQL/PostgreSQL互換、最大15リードレプリカ、3AZに6コピー自動保存、フェイルオーバー高速、Aurora Serverlessで自動スケール。'
        },
        {
          heading: 'DynamoDB',
          body: 'フルマネージドNoSQL、ミリ秒応答、無制限スケール。プロビジョンド(RCU/WCU指定)とオンデマンド(従量)。DAX(マイクロ秒キャッシュ)、Global Tables(マルチリージョン)、Streams(変更検知)、TTL(自動削除)。'
        },
        {
          heading: 'キャッシュとデータウェアハウス',
          body: 'ElastiCache Redis(永続化可、複雑なデータ型、Pub/Sub)、Memcached(シンプル、マルチスレッド)。Redshift(列指向DWH、PB級、Spectrumでs3直接クエリ)、Athena(S3への直接SQL、サーバーレス)。'
        },
        {
          heading: 'その他DBサービス',
          body: 'Neptune(グラフDB、ソーシャル分析)、DocumentDB(MongoDB互換)、Keyspaces(Cassandra互換)、Timestream(時系列)、QLDB(台帳、改ざん不可)、MemoryDB(Redis互換、永続化)。'
        }
      ],
      keywords: ['Aurora', 'DynamoDB', 'ElastiCache', 'Redshift', 'Athena']
    },
    {
      id: 'saa-decouple',
      icon: '🔄',
      title: '疎結合とサーバーレス',
      summary: 'メッセージング・イベント駆動・サーバーレスアーキテクチャを習得します。',
      sections: [
        {
          heading: 'SQS(キューサービス)',
          body: '標準キュー(順序保証なし、少なくとも1回配信、ほぼ無制限のスループット)とFIFOキュー(順序保証、重複排除、300TPS/3000TPSバッチ)。可視性タイムアウト、デッドレターキュー、ロングポーリングで効率化。'
        },
        {
          heading: 'SNS(Pub/Sub通知)',
          body: 'トピックに発行→複数サブスクライバー(SQS、Lambda、Email、SMS、HTTP)に同時配信。Fan-outパターン(SNS→複数SQS)が定番。メッセージフィルタリング可能。'
        },
        {
          heading: 'Lambda',
          body: '最大15分実行、128MB〜10GBメモリ、エフェメラルストレージ最大10GB。同期(API Gateway等)/非同期(S3等)/ストリーム(Kinesis等)起動。同時実行数制御、Provisioned Concurrency(コールドスタート回避)。'
        },
        {
          heading: 'API Gateway/EventBridge/Step Functions',
          body: 'API Gateway: REST/HTTP/WebSocket API、認証(Cognito/Lambda Authorizer)、スロットリング。EventBridge: イベントバス、SaaS連携、スケジュール。Step Functions: ワークフロー定義、状態管理、長時間処理。'
        }
      ],
      keywords: ['SQS', 'SNS', 'Lambda', 'API Gateway', 'EventBridge']
    },
    {
      id: 'saa-perf',
      icon: '⚡',
      title: 'パフォーマンスとキャッシング',
      summary: 'CloudFront、グローバルアクセラレーター、キャッシュ戦略を学びます。',
      sections: [
        {
          heading: 'CloudFront',
          body: 'グローバルCDN。オリジン(S3、ALB、EC2、外部HTTP)からコンテンツをキャッシュ。署名付きURL/Cookie、地理制限、OAI/OAC(S3直アクセス遮断)、Lambda@Edge/CloudFront Functions(エッジコンピューティング)。'
        },
        {
          heading: 'Global Accelerator',
          body: 'AWSのバックボーンネットワーク経由で高速化。固定のAnycast IPを2つ提供、最寄りのエッジから最適なリージョンへ。CloudFrontがHTTPコンテンツ向けなのに対し、こちらはTCP/UDPの非HTTP向け(ゲーム、IoT、音声など)。'
        },
        {
          heading: 'キャッシュ戦略',
          body: 'ElastiCacheで複雑なクエリ結果をキャッシュ、DAXでDynamoDBを高速化、CloudFrontで静的コンテンツ配信、API Gatewayキャッシュでバックエンド負荷軽減。'
        }
      ],
      keywords: ['CloudFront', 'Global Accelerator', 'OAI/OAC', 'Lambda@Edge', 'DAX']
    }
  ],

  SAP: [
    {
      id: 'sap-multi-account',
      icon: '🏢',
      title: 'マルチアカウント戦略',
      summary: '大規模組織向けのアカウント設計とガバナンスを学びます。',
      sections: [
        {
          heading: 'AWS Organizations',
          body: '複数AWSアカウントを統合管理。OU(組織単位)でグループ化、SCP(サービスコントロールポリシー)で組織横断の権限境界を強制(IAMより上位)、一括請求(Consolidated Billing)、リザーブドインスタンス・Savings Plansの共有。'
        },
        {
          heading: 'Control Tower',
          body: 'マルチアカウント環境を自動構築・管理。Landing Zoneを数時間で展開、Guardrails(予防的・発見的)で標準化、Account Factoryで標準化されたアカウント発行。AFT(Account Factory for Terraform)でIaC連携。'
        },
        {
          heading: 'IAM Identity Center(旧SSO)',
          body: 'マルチアカウントへのシングルサインオン。外部IdP(Azure AD、Okta等)と連携、Permission Setsで権限テンプレート定義、ABAC(属性ベースアクセス制御)で動的な権限付与。'
        },
        {
          heading: 'クロスアカウント連携',
          body: 'IAMロールの引き受け(sts:AssumeRole)、リソースベースポリシー(S3バケットポリシー等)、RAM(Resource Access Manager、VPCサブネット等の共有)、Transit Gateway共有でネットワーク統合。'
        }
      ],
      keywords: ['Organizations', 'SCP', 'Control Tower', 'IAM Identity Center', 'RAM']
    },
    {
      id: 'sap-migration',
      icon: '🚚',
      title: '大規模移行戦略',
      summary: 'オンプレからクラウドへの移行手法と関連サービスを学びます。',
      sections: [
        {
          heading: '7Rの移行戦略',
          body: 'Retire(廃止)、Retain(保持)、Rehost(リフト&シフト、最速)、Relocate(VMware移行)、Repurchase(SaaS切替)、Replatform(部分的近代化)、Refactor(再構築、最高コスト・最高効果)。'
        },
        {
          heading: '移行ツール',
          body: 'AWS MGN(Application Migration Service、サーバー継続レプリケーション)、DMS(Database Migration Service、異種DB間も可)、SMS→MGN移行、DataSync(オンプレ⇔AWSストレージ高速転送)、Snow Family(物理デバイス転送)。'
        },
        {
          heading: 'Snow Family',
          body: 'Snowcone(8TB、エッジ処理)、Snowball Edge Storage Optimized(80TB)、Snowball Edge Compute Optimized(42TB+GPU)、Snowmobile(100PB、トラック)。ネットワーク転送が現実的でない大容量で利用。'
        },
        {
          heading: 'Hybrid接続',
          body: 'Storage Gateway(File/Volume/Tape)、Direct Connect Gateway(複数リージョン・VPC接続)、Outposts(オンプレに置くAWSラック)、Local Zones(主要都市の低レイテンシ拠点)、Wavelength(5Gキャリア網内)。'
        }
      ],
      keywords: ['7R', 'AWS MGN', 'DMS', 'Snow Family', 'Outposts']
    },
    {
      id: 'sap-security',
      icon: '🛡️',
      title: '高度なセキュリティ',
      summary: '組織レベルのセキュリティ統制と監査を設計します。',
      sections: [
        {
          heading: 'ガバナンスとログ',
          body: 'CloudTrail(API監査、組織全体ログ可)、Config(リソース設定変更追跡、コンプライアンスルール)、Security Hub(セキュリティ統合ダッシュボード)、Detective(セキュリティ調査支援)、Audit Manager(コンプライアンス監査自動化)。'
        },
        {
          heading: '脅威検知',
          body: 'GuardDuty(機械学習による異常検知、VPCフローログ・CloudTrail・DNSログを分析)、Inspector(EC2・ECR・Lambdaの脆弱性継続スキャン)、Macie(S3内の個人情報検出)、IAM Access Analyzer(意図しない外部共有検出)。'
        },
        {
          heading: '暗号化と鍵管理',
          body: 'KMS(エンベロープ暗号化、CMK/カスタマー管理キー/AWS管理キー、自動ローテーション)、CloudHSM(専用ハードウェア、FIPS 140-2 Level 3)、Certificate Manager(SSL/TLS証明書無料発行・自動更新)、Secrets Manager(認証情報の自動ローテーション)。'
        },
        {
          heading: 'ネットワーク防御',
          body: 'AWS WAF(L7、SQLi/XSS等、マネージドルール)、Shield Standard(無料、L3/L4 DDoS)/Advanced(L7DDoS、24/7サポート、コスト保護)、Network Firewall(VPC境界のステートフルFW)、Firewall Manager(組織横断ルール管理)。'
        }
      ],
      keywords: ['CloudTrail', 'Config', 'GuardDuty', 'KMS', 'Shield Advanced']
    },
    {
      id: 'sap-cost',
      icon: '💸',
      title: 'コスト最適化(高度)',
      summary: '組織レベルのコスト管理と最適化技法を習得します。',
      sections: [
        {
          heading: '購入オプション戦略',
          body: 'Compute Savings Plans(柔軟性高、EC2/Lambda/Fargate対応)、EC2 Instance Savings Plans(特定ファミリー固定で割引最大)、Convertible RI(ファミリー変更可)、Standard RI(変更不可、割引最大)。組合せで最適化。'
        },
        {
          heading: 'コスト可視化と配賦',
          body: 'コスト配分タグ(必須、リソースに付与しタグごとに集計)、Cost Categories(ルールベースで仮想グルーピング)、Cost Explorer Rightsizing(EC2サイズ最適化提案)、Compute Optimizer(EC2/EBS/Lambda/Auto Scaling提案、機械学習ベース)。'
        },
        {
          heading: 'コスト削減テクニック',
          body: 'スポットインスタンス活用(Spot Fleet、EMR/ECS/EKS連携)、S3ライフサイクル自動化、不要EBSスナップショット削除、未使用EIP削除、Aurora Serverless v2でスケーリング、Lambda Provisioned Concurrencyの計画利用。'
        }
      ],
      keywords: ['Savings Plans', 'Compute Optimizer', 'Cost Categories', 'スポット', 'コスト配分タグ']
    },
    {
      id: 'sap-ml-analytics',
      icon: '🤖',
      title: '分析・機械学習',
      summary: 'データ分析基盤とMLサービスの選定基準を学びます。',
      sections: [
        {
          heading: 'データレイクとETL',
          body: 'S3(データレイク基盤)、Lake Formation(データレイク構築・権限管理)、Glue(サーバーレスETL、データカタログ、クローラー)、EMR(マネージドHadoop/Spark)、DataBrew(ノーコードデータ前処理)。'
        },
        {
          heading: '分析サービス',
          body: 'Athena(S3直接SQL、サーバーレス)、Redshift(DWH、Spectrumでs3クエリ)、QuickSight(BI、ML Insights)、OpenSearch(全文検索・分析)、Kinesis Data Streams(リアルタイムストリーム)、Firehose(ストリーム→S3/Redshift)、MSK(マネージドKafka)。'
        },
        {
          heading: '機械学習サービス',
          body: 'SageMaker(統合MLプラットフォーム、構築・訓練・デプロイ)、Bedrock(基盤モデルAPI、Claude/Llama等)、Comprehend(NLP)、Rekognition(画像・動画分析)、Textract(文書OCR)、Transcribe(音声→テキスト)、Polly(テキスト→音声)、Translate(翻訳)、Personalize(レコメンド)、Forecast(時系列予測)。'
        }
      ],
      keywords: ['Glue', 'Athena', 'Kinesis', 'SageMaker', 'Bedrock']
    }
  ]
};
