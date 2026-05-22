// AWSクイズデータ
window.QUIZ_DATA = {
  CLF: [
    {
      q: 'AWSの責任共有モデルにおいて、AWSの責任範囲はどれか？',
      choices: [
        'EC2インスタンス上のOSパッチ適用',
        'IAMユーザーの権限設定',
        'データセンターの物理セキュリティ',
        'S3バケットへのアクセス制御'
      ],
      answer: 2,
      explain: 'AWSは「クラウドのセキュリティ」(物理インフラ、ハードウェア、ハイパーバイザーまで)を担当。OSパッチやIAM、S3バケット設定など「クラウド内のセキュリティ」は利用者の責任です。'
    },
    {
      q: '複数のアベイラビリティゾーン(AZ)を利用する主な目的は？',
      choices: [
        'コスト削減のため',
        '高可用性と耐障害性の確保',
        'データ転送速度の向上',
        'サービス料金の値引き'
      ],
      answer: 1,
      explain: 'AZは物理的に分離されており、複数AZにシステムを分散することで1つのAZ障害時も継続稼働可能になります。'
    },
    {
      q: '従量課金制(Pay-as-you-go)のメリットとして正しいものは？',
      choices: [
        '使用量に関わらず固定料金',
        '初期投資が大きい',
        '使った分だけ支払う',
        '長期契約必須'
      ],
      answer: 2,
      explain: 'クラウドの基本原則。CAPEX(初期投資)からOPEX(運用費)への転換が大きな価値です。'
    },
    {
      q: 'コストを継続的に監視・予算アラートを設定するサービスは？',
      choices: ['CloudWatch', 'AWS Budgets', 'Trusted Advisor', 'Cost Explorer'],
      answer: 1,
      explain: 'AWS Budgetsは予算を設定し、超過時にアラート通知できます。Cost Explorerは可視化・予測、Trusted Advisorは最適化提言が主目的です。'
    },
    {
      q: 'ルートユーザーの推奨される扱いは？',
      choices: [
        '日常的に使用する',
        'パスワードを共有する',
        'MFAを有効化し、日常使用しない',
        '権限を制限する'
      ],
      answer: 2,
      explain: 'ルートユーザーは全権限を持つため、MFA必須・日常使わない・IAMユーザーを別途作成、が原則です。ルートの権限は制限できません。'
    },
    {
      q: '24時間365日の技術サポート、最速15分応答、専任TAMが付くサポートプランは？',
      choices: ['Developer', 'Business', 'Enterprise On-Ramp', 'Enterprise'],
      answer: 3,
      explain: 'Enterpriseプランのみ専任TAM(テクニカルアカウントマネージャー)が付き、ビジネスクリティカル時15分応答です。'
    },
    {
      q: '中断を許容できるバッチ処理で最大90%割引で使えるEC2購入オプションは？',
      choices: ['オンデマンド', 'リザーブドインスタンス', 'スポットインスタンス', 'Dedicated Host'],
      answer: 2,
      explain: 'スポットインスタンスはAWSの余剰キャパシティを最大90%引きで利用可能。ただし2分前通知で中断される可能性があり、中断耐性のあるワークロード向け。'
    },
    {
      q: 'AWSが推奨する Well-Architected Frameworkの柱に含まれないものは？',
      choices: ['運用上の優秀性', 'セキュリティ', 'マーケティング戦略', '持続可能性'],
      answer: 2,
      explain: 'Well-Architected Frameworkの6つの柱は、運用上の優秀性・セキュリティ・信頼性・パフォーマンス効率・コスト最適化・持続可能性です。'
    },
    {
      q: 'グローバルにコンテンツを高速配信するCDNサービスは？',
      choices: ['CloudFront', 'Route 53', 'Direct Connect', 'API Gateway'],
      answer: 0,
      explain: 'CloudFrontがCDN。エッジロケーションからキャッシュ配信します。Route 53はDNSサービス。'
    },
    {
      q: 'サーバーレスでコードを実行できるサービスは？',
      choices: ['EC2', 'Lambda', 'Lightsail', 'Elastic Beanstalk'],
      answer: 1,
      explain: 'Lambdaは完全マネージドのサーバーレス実行環境。最大15分の実行時間、メモリ128MB〜10GB対応。'
    },
    {
      q: 'オンプレミスとAWS間で専用線接続を提供するサービスは？',
      choices: ['VPN', 'Direct Connect', 'Transit Gateway', 'CloudFront'],
      answer: 1,
      explain: 'Direct Connectは物理的な専用線接続で、低レイテンシ・高帯域・安定した帯域を提供。VPNは公衆インターネット経由の暗号化トンネル。'
    },
    {
      q: 'AWS Trusted Advisorの5カテゴリーに含まれないものは？',
      choices: ['コスト最適化', 'セキュリティ', 'パフォーマンス', 'マーケティング'],
      answer: 3,
      explain: '5カテゴリーはコスト最適化・セキュリティ・耐障害性・パフォーマンス・サービス制限です。'
    }
  ],

  SAA: [
    {
      q: 'プライベートサブネット内のEC2インスタンスからインターネットにアウトバウンド接続するために必要なものは？',
      choices: [
        'Internet Gateway',
        'NAT Gateway',
        'VPC Endpoint',
        'Direct Connect'
      ],
      answer: 1,
      explain: 'NAT Gatewayはプライベートサブネットからのアウトバウンド通信を可能にし、インターネットからの直接インバウンドは遮断します。IGWはVPC全体のインターネット接続用。'
    },
    {
      q: 'RDSのMulti-AZ配置と読み取りレプリカの違いとして正しいものは？',
      choices: [
        'どちらも読み取り性能向上が主目的',
        'Multi-AZは高可用性、リードレプリカは読み取り性能向上',
        'リードレプリカは同期レプリケーション',
        'Multi-AZは別リージョンに配置'
      ],
      answer: 1,
      explain: 'Multi-AZ: 同期レプリケーションでフェイルオーバー(HA目的、スタンバイには読み取り不可)。リードレプリカ: 非同期、読み取り分散用。目的が異なる。'
    },
    {
      q: 'S3でアクセス頻度が低く、最低保存期間30日のオブジェクトに最適なストレージクラスは？',
      choices: ['S3 Standard', 'S3 Standard-IA', 'S3 Glacier Deep Archive', 'S3 One Zone-IA'],
      answer: 1,
      explain: 'Standard-IAは低頻度アクセス向けで最低30日保存。マルチAZで耐久性99.999999999%(9 nines)。'
    },
    {
      q: 'ALBとNLBの選択基準として適切なのは？',
      choices: [
        'ALBはL4、NLBはL7',
        'ALBはHTTP/HTTPSのパスベースルーティングに最適、NLBは超低レイテンシのTCP/UDPに最適',
        'NLBはLambdaターゲットに対応',
        'ALBは固定IPアドレス対応'
      ],
      answer: 1,
      explain: 'ALB(L7、HTTP/HTTPS、パス/ホストベース、Lambdaターゲット可)、NLB(L4、TCP/UDP、超低レイテンシ、固定IP)。Lambdaターゲット可はALBの方。'
    },
    {
      q: 'SQS標準キューとFIFOキューの違いとして正しいものは？',
      choices: [
        '標準キューは順序保証あり',
        'FIFOキューは順序保証・重複排除あり、スループットは300TPS(バッチ3000)',
        '両方とも順序保証あり',
        'FIFOキューはスループット無制限'
      ],
      answer: 1,
      explain: 'FIFOは順序・一意性保証、スループット制限あり。標準は順序保証なし・少なくとも1回配信・ほぼ無制限スループット。'
    },
    {
      q: 'EC2インスタンスから S3バケットに、インターネットを経由せずアクセスする方法は？',
      choices: [
        'NAT Gatewayを利用',
        'Gateway型VPC Endpoint(S3用)を利用',
        'Direct Connectを利用',
        'Transit Gatewayを利用'
      ],
      answer: 1,
      explain: 'S3とDynamoDBはGateway型VPC Endpoint(無料)。それ以外のサービスはInterface型(有料、ENI経由)。'
    },
    {
      q: 'DynamoDBで予測不能なトラフィックパターンに最適な課金モデルは？',
      choices: ['プロビジョンドキャパシティ', 'リザーブドキャパシティ', 'オンデマンドキャパシティ', 'スポットキャパシティ'],
      answer: 2,
      explain: 'オンデマンドは事前のキャパシティ設定不要で、実際の使用量に応じた課金。予測不能やスパイクのあるワークロード向け。'
    },
    {
      q: 'リアルタイムでデータをストリーミング処理し、S3やRedshiftに配信したい。最適なサービスは？',
      choices: ['SQS', 'Kinesis Data Firehose', 'EventBridge', 'Step Functions'],
      answer: 1,
      explain: 'Firehoseはストリーミングデータを自動的にS3/Redshift/OpenSearch/Splunkに配信するフルマネージドサービス。コーディング不要。'
    },
    {
      q: 'ALBにEC2を複数AZで配置している。新しいトラフィックを古いインスタンスにルーティングしないようにする機能は？',
      choices: [
        'スティッキーセッション',
        'コネクションドレイニング(登録解除遅延)',
        'クロスゾーン負荷分散',
        'ヘルスチェック'
      ],
      answer: 1,
      explain: 'コネクションドレイニング(Deregistration Delay)で、登録解除中のインスタンスへの新規ルーティングを止めつつ既存接続を完了させます。'
    },
    {
      q: 'EBSスナップショットの保存先は？',
      choices: ['EBS自体', 'S3(ユーザーから直接見えない領域)', 'Glacier', 'EFS'],
      answer: 1,
      explain: 'EBSスナップショットはS3に保存されますが、ユーザーのバケットには表示されません。増分バックアップで保存されます。'
    },
    {
      q: 'CloudFrontでオリジンS3バケットへの直接アクセスを禁止し、CloudFront経由のみ許可する仕組みは？',
      choices: ['署名付きURL', 'OAI/OAC(Origin Access Identity/Control)', 'CORS設定', 'IAMロール'],
      answer: 1,
      explain: 'OAI(旧)/OAC(新・推奨)を使うと、S3バケットポリシーでCloudFront経由のみ許可できます。'
    },
    {
      q: 'Aurora の主要な特徴として正しいものは？',
      choices: [
        '最大3つのリードレプリカ',
        '6つのコピーを3つのAZに自動保存',
        '同期レプリケーション必須',
        'MySQLのみ対応'
      ],
      answer: 1,
      explain: 'Auroraは3AZに6コピー自動保存(4/6書込・3/6読込で動作可)、最大15リードレプリカ、MySQL/PostgreSQL互換。'
    },
    {
      q: 'ECSとEKSの違いとして正しいものは？',
      choices: [
        'ECSはKubernetes、EKSはAWS独自',
        'ECSはAWS独自のオーケストレーター、EKSはマネージドKubernetes',
        'どちらもKubernetesベース',
        'EKSはサーバーレスのみ'
      ],
      answer: 1,
      explain: 'ECS: AWS独自のシンプルなコンテナオーケストレーター。EKS: マネージドKubernetes。両方ともFargateでサーバーレス実行可。'
    },
    {
      q: 'グローバルに分散するアプリでTCP/UDPトラフィックを高速化、固定IPが必要な場合に使うサービスは？',
      choices: ['CloudFront', 'Global Accelerator', 'Route 53', 'API Gateway'],
      answer: 1,
      explain: 'Global Acceleratorは固定Anycast IP・AWSバックボーン経由でTCP/UDPを高速化。CloudFrontはHTTP系コンテンツ配信向け。'
    },
    {
      q: 'セキュリティグループとNACLの違いとして正しいものは？',
      choices: [
        'SGはステートレス、NACLはステートフル',
        'SGはステートフル(許可のみ)、NACLはステートレス(許可・拒否両方)',
        'NACLはENI単位',
        '両方ともサブネット単位'
      ],
      answer: 1,
      explain: 'SG: ステートフル、許可ルールのみ、ENI単位。NACL: ステートレス、許可・拒否両方、サブネット単位、明示的に戻りも許可必要。'
    }
  ],

  SAP: [
    {
      q: 'AWS Organizationsで子アカウントの権限を強制的に制限したい。使うべきは？',
      choices: [
        'IAMポリシー',
        'SCP(サービスコントロールポリシー)',
        'リソースベースポリシー',
        'バケットポリシー'
      ],
      answer: 1,
      explain: 'SCPはOrganizations配下のアカウントの権限境界を強制します。IAMポリシーで許可されていてもSCPで拒否されれば実行不可。ただしSCP単体では権限を付与しません。'
    },
    {
      q: '複数アカウント・複数リージョンでVPCを統合管理するハブ&スポーク構成を実現するのは？',
      choices: ['VPC Peering', 'Transit Gateway', 'PrivateLink', 'Direct Connect'],
      answer: 1,
      explain: 'Transit GatewayはVPC、VPN、Direct Connectをハブで集約。VPCピアリングは1対1で推移的接続不可なので大規模には不向き。'
    },
    {
      q: 'オンプレミスからAWSへ100TBのデータを物理デバイスで転送したい。最適なのは？',
      choices: ['DataSync', 'Snowball Edge', 'Storage Gateway', 'Direct Connect'],
      answer: 1,
      explain: 'Snowball Edge Storage Optimizedは80TB対応。100TBクラスなら複数台または上位機種。ネットワーク転送が現実的でない容量で利用。'
    },
    {
      q: '異なるDBエンジン間(Oracle→Aurora PostgreSQL)の移行を支援するサービスは？',
      choices: ['DataSync', 'DMS(Database Migration Service)', 'SMS', 'AWS Backup'],
      answer: 1,
      explain: 'DMSは同種・異種DB間移行に対応。スキーマ変換はSCT(Schema Conversion Tool)と組み合わせて使用。'
    },
    {
      q: 'マルチアカウント環境を自動構築し、ガードレールで標準化するサービスは？',
      choices: ['Control Tower', 'Service Catalog', 'CloudFormation', 'Config'],
      answer: 0,
      explain: 'Control TowerはLanding Zoneを自動構築、Guardrailsで予防的(SCP)・発見的(Config Rules)統制、Account Factoryで標準アカウント発行。'
    },
    {
      q: '組織全体のCloudTrailログを単一S3バケットに集約する最適な方法は？',
      choices: [
        '各アカウントで個別にS3に保存',
        'Organizations統合の組織トレイル(Organization Trail)を作成',
        'CloudWatch Logsに送信',
        '手動でログをコピー'
      ],
      answer: 1,
      explain: '組織トレイルは管理アカウントで一度設定すれば、組織配下の全アカウントのCloudTrailログを集約管理できます。'
    },
    {
      q: '機械学習で異常なAPI呼び出しを継続的に検知するサービスは？',
      choices: ['Inspector', 'GuardDuty', 'Macie', 'Config'],
      answer: 1,
      explain: 'GuardDutyはCloudTrail・VPCフローログ・DNSログを機械学習で分析し脅威検知。Inspectorは脆弱性スキャン、Macieは個人情報検出。'
    },
    {
      q: 'S3バケット内のPII(個人情報)を自動検出するサービスは？',
      choices: ['Macie', 'GuardDuty', 'Inspector', 'Detective'],
      answer: 0,
      explain: 'Macieは機械学習でS3内のPII・PHIなどの機密データを発見・分類します。'
    },
    {
      q: 'EC2のサイズが適切か機械学習で分析・提案するサービスは？',
      choices: ['Trusted Advisor', 'Compute Optimizer', 'Cost Explorer', 'Config'],
      answer: 1,
      explain: 'Compute OptimizerはEC2/EBS/Lambda/Auto Scalingに対し機械学習ベースで最適サイズ提案。Trusted Advisorは基本的なルールベースチェック。'
    },
    {
      q: 'Aurora Globalデータベースの主な利点は？',
      choices: [
        '同一リージョン内の高可用性',
        '複数リージョン間の低遅延読み取りとDR(1秒未満レプリ、1分以内昇格)',
        'コスト削減',
        'NoSQL対応'
      ],
      answer: 1,
      explain: 'Aurora Globalは1秒未満のクロスリージョンレプリケーション、1分以内のセカンダリ昇格でDR最適。最大5セカンダリリージョン。'
    },
    {
      q: '組織全体のAWS WAFルールを一元管理するサービスは？',
      choices: ['Security Hub', 'Firewall Manager', 'GuardDuty', 'Shield Advanced'],
      answer: 1,
      explain: 'Firewall Managerは組織全体のWAF/Shield Advanced/Security Group/Network Firewallルールを一元管理。'
    },
    {
      q: 'リフト&シフトでオンプレサーバーをEC2に継続レプリケーション移行するサービスは？',
      choices: ['DataSync', 'AWS MGN(Application Migration Service)', 'DMS', 'Storage Gateway'],
      answer: 1,
      explain: 'AWS MGN(旧CloudEndure Migration)は継続的ブロックレベルレプリケーションでカットオーバー時間最小化。'
    },
    {
      q: 'Lambda関数のコールドスタートを回避し、即時応答が必要な場合に使うのは？',
      choices: [
        '同時実行数制限',
        'Reserved Concurrency',
        'Provisioned Concurrency',
        'Lambda@Edge'
      ],
      answer: 2,
      explain: 'Provisioned Concurrencyは指定数の実行環境を常時ウォーム状態に保ち、コールドスタート排除。Reserved Concurrencyは同時実行数の確保用途。'
    },
    {
      q: 'S3への大量データ転送をインターネット経由で高速化する機能は？',
      choices: ['S3 Transfer Acceleration', 'Direct Connect', 'DataSync', 'Snowball'],
      answer: 0,
      explain: 'S3 Transfer Accelerationは最寄りのCloudFrontエッジを経由してS3にアップロード、長距離転送を高速化。'
    },
    {
      q: 'コンテナをサーバーレスで実行できるサービスの組合せは？',
      choices: [
        'ECS on EC2, EKS on EC2',
        'ECS on Fargate, EKS on Fargate',
        'Lambda, EC2',
        'Elastic Beanstalk, Lightsail'
      ],
      answer: 1,
      explain: 'Fargateを使えばECS/EKS両方ともサーバーレスでコンテナ実行可能。EC2ノード管理不要。'
    }
  ]
};
