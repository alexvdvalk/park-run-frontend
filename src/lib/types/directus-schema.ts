export interface Course {
	/** @primaryKey */
	id: string;
	/** @description Unique URL slug (e.g., 'tootingcommon') @required */
	slug: string;
	/** @description Course name (e.g., 'Tooting Common') @required */
	name: string;
	/** @description Full course description */
	description?: string | null;
	/** @description Location/address of the course */
	location?: string | null;
	/** @description GPS coordinates (lat/lng) */
	coordinates?: Record<string, any> | null;
	/** @description Course distance (typically 5k) */
	distance?: string;
	/** @description Country where course is located */
	country?: string | null;
	/** @description Region/county */
	region?: string | null;
	/** @description Regular start time (e.g., 09:00) */
	start_time?: string | null;
	/** @description Day of the week events occur */
	event_day?: 'saturday' | 'sunday' | null;
	/** @description Course map image */
	course_map?: DirectusFile | string | null;
	/** @description Official Parkrun course URL */
	website_url?: string | null;
	/** @description Facebook page URL */
	facebook_url?: string | null;
	/** @description Male course record time (MM:SS) */
	course_record_male?: string | null;
	/** @description Female course record time (MM:SS) */
	course_record_female?: string | null;
	/** @description Terrain type */
	terrain?: 'grass' | 'trail' | 'road' | 'mixed' | null;
	/** @description Average number of finishers per event */
	average_finishers?: number | null;
	/** @description Date of first event */
	first_event_date?: string | null;
	status?: 'active' | 'suspended' | 'cancelled';
	sort?: number | null;
	date_created?: string | null;
	date_updated?: string | null;
	/** @description Course photos gallery */
	photos?: CoursesFile[] | string[];
	/** @description All weekly events at this course */
	events?: WeeklyEvent[] | string[];
}

export interface CoursesFile {
	/** @primaryKey */
	id: number;
	courses_id?: Course | string | null;
	directus_files_id?: DirectusFile | string | null;
}

export interface EventResult {
	/** @primaryKey */
	id: string;
	/** @description The weekly event this result is for @required */
	event: WeeklyEvent | string;
	/** @description The runner who achieved this result @required */
	user: User | string;
	/** @description Overall finishing position @required */
	position: number;
	/** @description Finish time in MM:SS format (e.g., 23:45) @required */
	finish_time: string;
	/** @description Finish time in seconds (for sorting/calculations) */
	finish_time_seconds?: number | null;
	/** @description Age category at time of event */
	age_category?: 'JM10' | 'JM15' | 'SM18' | 'SM35' | 'VM40' | 'VM45' | 'VM50' | 'VM55' | 'VM60' | 'VM65' | 'VM70' | 'JW10' | 'JW15' | 'SW18' | 'SW35' | 'VW40' | 'VW45' | 'VW50' | 'VW55' | 'VW60' | 'VW65' | 'VW70' | null;
	/** @description Position within gender category */
	gender_position?: number | null;
	/** @description Age grade percentage */
	age_grade?: number | null;
	/** @description Was this a personal best? */
	is_pb?: boolean;
	/** @description Was this their first ever Parkrun? */
	is_first_timer?: boolean;
	/** @description Total number of Parkruns completed by this user at time of event */
	run_count?: number | null;
	/** @description Milestone achieved (if any) */
	achievement_milestone?: '10' | '25' | '50' | '100' | '250' | '500' | null;
	/** @description Additional notes (e.g., special achievements, issues) */
	notes?: string | null;
	status?: 'confirmed' | 'pending' | 'disputed';
	date_created?: string | null;
	date_updated?: string | null;
}

export interface EventVolunteer {
	/** @primaryKey */
	id: string;
	/** @description The weekly event being volunteered at @required */
	event: WeeklyEvent | string;
	/** @description The volunteer @required */
	user: User | string;
	/** @description The volunteer role performed @required */
	role: VolunteerRole | string;
	/** @description Additional notes about this volunteer assignment */
	notes?: string | null;
	date_created?: string | null;
	date_updated?: string | null;
}

export interface PersonalBest {
	/** @primaryKey */
	id: string;
	/** @description The runner @required */
	user: User | string;
	/** @description The course where PB was achieved @required */
	course: Course | string;
	/** @description Personal best time in MM:SS format @required */
	best_time: string;
	/** @description Best time in seconds for sorting */
	best_time_seconds?: number | null;
	/** @description Event where this PB was achieved */
	achieved_at_event?: WeeklyEvent | string | null;
	/** @description Date when this PB was achieved */
	achieved_date?: string | null;
	date_created?: string | null;
	date_updated?: string | null;
}

export interface RunningClub {
	/** @primaryKey */
	id: string;
	/** @description Club name @required */
	name: string;
	/** @description Club website URL */
	website?: string | null;
	/** @description Club location/area */
	location?: string | null;
	/** @description Brief description of the club */
	description?: string | null;
	/** @description Club logo */
	logo?: DirectusFile | string | null;
	status?: 'active' | 'inactive';
	sort?: number | null;
	date_created?: string | null;
	date_updated?: string | null;
	/** @description Club members */
	members?: User[] | string[];
}

export interface User {
	/** @primaryKey */
	id: string;
	/** @description Link to Directus user for authentication */
	directus_user?: DirectusUser | string | null;
	/** @description Unique Parkrun ID (e.g., A123456) @required */
	parkrun_id: string;
	/** @required */
	first_name: string;
	/** @required */
	last_name: string;
	/** @description Email address */
	email?: string | null;
	/** @description Date of birth for age category calculations */
	date_of_birth?: string | null;
	gender?: 'male' | 'female' | 'other' | null;
	/** @description User's registered home Parkrun course */
	home_course?: Course | string | null;
	/** @description Profile picture */
	avatar?: DirectusFile | string | null;
	status?: 'published' | 'draft' | 'archived';
	sort?: number | null;
	date_created?: string | null;
	date_updated?: string | null;
	/** @description Running club membership */
	running_club?: RunningClub | string | null;
	/** @description All results for this user */
	results?: EventResult[] | string[];
	/** @description All volunteer sessions for this user */
	volunteer_sessions?: EventVolunteer[] | string[];
	/** @description Personal bests at each course */
	personal_bests_list?: PersonalBest[] | string[];
	/** @description User statistics and achievements */
	statistics?: UserStatistic[] | string[];
}

export interface UserStatistic {
	/** @primaryKey */
	id: string;
	/** @description The runner these stats belong to @required */
	user: User | string;
	/** @description Total number of Parkruns completed */
	total_runs?: number;
	/** @description Total number of times volunteered */
	total_volunteer_sessions?: number;
	/** @description Number of different courses run at */
	total_courses_run?: number;
	/** @description Fastest time across all courses (MM:SS) */
	fastest_time?: string | null;
	/** @description Fastest time in seconds */
	fastest_time_seconds?: number | null;
	/** @description Average finish time (MM:SS) */
	average_time?: string | null;
	/** @description Date of first ever Parkrun */
	first_run_date?: string | null;
	/** @description Date of most recent Parkrun */
	last_run_date?: string | null;
	/** @description Current consecutive weekly attendance streak */
	current_streak?: number;
	/** @description Longest ever consecutive weekly attendance streak */
	longest_streak?: number;
	date_created?: string | null;
	date_updated?: string | null;
}

export interface VolunteerRole {
	/** @primaryKey */
	id: string;
	/** @description Role name (e.g., 'Timekeeper', 'Marshal', 'Tail Walker') @required */
	name: string;
	/** @description Description of the role and responsibilities */
	description?: string | null;
	/** @description Icon identifier for this role */
	icon?: string | null;
	/** @description Color for this role */
	color?: string | null;
	sort?: number | null;
	date_created?: string | null;
	date_updated?: string | null;
}

export interface WeeklyEvent {
	/** @primaryKey */
	id: string;
	/** @description The course where this event takes place @required */
	course: Course | string;
	/** @description Sequential event number for this course (e.g., 428) @required */
	event_number: number;
	/** @description Date when this event occurred @required */
	event_date: string;
	/** @description Actual start time (if different from course default) */
	start_time?: string | null;
	/** @description Total number of finishers */
	total_finishers?: number | null;
	/** @description Total number of volunteers */
	total_volunteers?: number | null;
	/** @description First male finisher */
	first_male_finisher?: User | string | null;
	/** @description First female finisher */
	first_female_finisher?: User | string | null;
	/** @description Weather during the event */
	weather_conditions?: 'sunny' | 'cloudy' | 'rainy' | 'windy' | 'snow' | null;
	/** @description Temperature in Celsius */
	temperature?: number | null;
	/** @description Name of the event director for this event */
	event_director?: string | null;
	/** @description Was this event cancelled? */
	cancelled?: boolean;
	/** @description Reason for cancellation (if applicable) */
	cancellation_reason?: string | null;
	/** @description Additional notes about this event */
	notes?: string | null;
	/** @description Are results published? */
	results_published?: boolean;
	status?: 'scheduled' | 'completed' | 'cancelled';
	sort?: number | null;
	date_created?: string | null;
	date_updated?: string | null;
	/** @description Event photos */
	photos?: WeeklyEventsFile[] | string[];
	/** @description All results for this event */
	results?: EventResult[] | string[];
	/** @description All volunteers for this event */
	volunteers?: EventVolunteer[] | string[];
}

export interface WeeklyEventsFile {
	/** @primaryKey */
	id: number;
	weekly_events_id?: WeeklyEvent | string | null;
	directus_files_id?: DirectusFile | string | null;
}

export interface DirectusAccess {
	/** @primaryKey */
	id: string;
	role?: DirectusRole | string | null;
	user?: DirectusUser | string | null;
	policy?: DirectusPolicy | string;
	sort?: number | null;
}

export interface DirectusActivity {
	/** @primaryKey */
	id: number;
	action?: string;
	user?: DirectusUser | string | null;
	timestamp?: string;
	ip?: string | null;
	user_agent?: string | null;
	collection?: string;
	item?: string;
	origin?: string | null;
	revisions?: DirectusRevision[] | string[];
}

export interface DirectusCollection {
	/** @primaryKey */
	collection: string;
	icon?: string | null;
	note?: string | null;
	display_template?: string | null;
	hidden?: boolean;
	singleton?: boolean;
	translations?: Array<{ language: string; translation: string; singular: string; plural: string }> | null;
	archive_field?: string | null;
	archive_app_filter?: boolean;
	archive_value?: string | null;
	unarchive_value?: string | null;
	sort_field?: string | null;
	accountability?: 'all' | 'activity' | null | null;
	color?: string | null;
	item_duplication_fields?: 'json' | null;
	sort?: number | null;
	group?: DirectusCollection | string | null;
	collapse?: string;
	preview_url?: string | null;
	versioning?: boolean;
}

export interface DirectusComment {
	/** @primaryKey */
	id: string;
	collection?: DirectusCollection | string;
	item?: string;
	comment?: string;
	date_created?: string | null;
	date_updated?: string | null;
	user_created?: DirectusUser | string | null;
	user_updated?: DirectusUser | string | null;
}

export interface DirectusField {
	/** @primaryKey */
	id: number;
	collection?: DirectusCollection | string;
	field?: string;
	special?: string[] | null;
	interface?: string | null;
	options?: 'json' | null;
	display?: string | null;
	display_options?: 'json' | null;
	readonly?: boolean;
	hidden?: boolean;
	sort?: number | null;
	width?: string | null;
	translations?: 'json' | null;
	note?: string | null;
	conditions?: 'json' | null;
	required?: boolean | null;
	group?: DirectusField | string | null;
	validation?: 'json' | null;
	validation_message?: string | null;
	searchable?: boolean;
}

export interface DirectusFile {
	/** @primaryKey */
	id: string;
	storage?: string;
	filename_disk?: string | null;
	filename_download?: string;
	title?: string | null;
	type?: string | null;
	folder?: DirectusFolder | string | null;
	uploaded_by?: DirectusUser | string | null;
	created_on?: string;
	modified_by?: DirectusUser | string | null;
	modified_on?: string;
	charset?: string | null;
	filesize?: number | null;
	width?: number | null;
	height?: number | null;
	duration?: number | null;
	embed?: string | null;
	description?: string | null;
	location?: string | null;
	tags?: string[] | null;
	metadata?: 'json' | null;
	focal_point_x?: number | null;
	focal_point_y?: number | null;
	tus_id?: string | null;
	tus_data?: 'json' | null;
	uploaded_on?: string | null;
}

export interface DirectusFolder {
	/** @primaryKey */
	id: string;
	name?: string;
	parent?: DirectusFolder | string | null;
}

export interface DirectusMigration {
	/** @primaryKey */
	version: string;
	name?: string;
	timestamp?: string | null;
}

export interface DirectusPermission {
	/** @primaryKey */
	id: number;
	collection?: string;
	action?: string;
	permissions?: 'json' | null;
	validation?: 'json' | null;
	presets?: 'json' | null;
	fields?: string[] | null;
	policy?: DirectusPolicy | string;
}

export interface DirectusPolicy {
	/** @primaryKey */
	id: string;
	/** @required */
	name: string;
	icon?: string;
	description?: string | null;
	ip_access?: string[] | null;
	enforce_tfa?: boolean;
	admin_access?: boolean;
	app_access?: boolean;
	permissions?: DirectusPermission[] | string[];
	users?: DirectusAccess[] | string[];
	roles?: DirectusAccess[] | string[];
}

export interface DirectusPreset {
	/** @primaryKey */
	id: number;
	bookmark?: string | null;
	user?: DirectusUser | string | null;
	role?: DirectusRole | string | null;
	collection?: string | null;
	search?: string | null;
	layout?: string | null;
	layout_query?: 'json' | null;
	layout_options?: 'json' | null;
	refresh_interval?: number | null;
	filter?: 'json' | null;
	icon?: string | null;
	color?: string | null;
}

export interface DirectusRelation {
	/** @primaryKey */
	id: number;
	many_collection?: string;
	many_field?: string;
	one_collection?: string | null;
	one_field?: string | null;
	one_collection_field?: string | null;
	one_allowed_collections?: string[] | null;
	junction_field?: string | null;
	sort_field?: string | null;
	one_deselect_action?: string;
}

export interface DirectusRevision {
	/** @primaryKey */
	id: number;
	activity?: DirectusActivity | string;
	collection?: string;
	item?: string;
	data?: 'json' | null;
	delta?: 'json' | null;
	parent?: DirectusRevision | string | null;
	version?: DirectusVersion | string | null;
}

export interface DirectusRole {
	/** @primaryKey */
	id: string;
	/** @required */
	name: string;
	icon?: string;
	description?: string | null;
	parent?: DirectusRole | string | null;
	children?: DirectusRole[] | string[];
	policies?: DirectusAccess[] | string[];
	users?: DirectusUser[] | string[];
}

export interface DirectusSession {
	/** @primaryKey */
	token: string;
	user?: DirectusUser | string | null;
	expires?: string;
	ip?: string | null;
	user_agent?: string | null;
	share?: DirectusShare | string | null;
	origin?: string | null;
	next_token?: string | null;
}

export interface DirectusSettings {
	/** @primaryKey */
	id: number;
	project_name?: string;
	project_url?: string | null;
	project_color?: string;
	project_logo?: DirectusFile | string | null;
	public_foreground?: DirectusFile | string | null;
	public_background?: DirectusFile | string | null;
	public_note?: string | null;
	auth_login_attempts?: number | null;
	auth_password_policy?: null | `/^.{8,}$/` | `/(?=^.{8,}$)(?=.*\\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+}{';'?>.<,])(?!.*\\s).*$/` | null;
	storage_asset_transform?: 'all' | 'none' | 'presets' | null;
	storage_asset_presets?: Array<{ key: string; fit: 'contain' | 'cover' | 'inside' | 'outside'; width: number; height: number; quality: number; withoutEnlargement: boolean; format: 'auto' | 'jpeg' | 'png' | 'webp' | 'tiff' | 'avif'; transforms: 'json' }> | null;
	custom_css?: string | null;
	storage_default_folder?: DirectusFolder | string | null;
	basemaps?: Array<{ name: string; type: 'raster' | 'tile' | 'style'; url: string; tileSize: number; attribution: string }> | null;
	mapbox_key?: string | null;
	module_bar?: 'json' | null;
	project_descriptor?: string | null;
	default_language?: string;
	custom_aspect_ratios?: Array<{ text: string; value: number }> | null;
	public_favicon?: DirectusFile | string | null;
	default_appearance?: 'auto' | 'light' | 'dark';
	default_theme_light?: string | null;
	theme_light_overrides?: 'json' | null;
	default_theme_dark?: string | null;
	theme_dark_overrides?: 'json' | null;
	report_error_url?: string | null;
	report_bug_url?: string | null;
	report_feature_url?: string | null;
	public_registration?: boolean;
	public_registration_verify_email?: boolean;
	public_registration_role?: DirectusRole | string | null;
	public_registration_email_filter?: 'json' | null;
	visual_editor_urls?: Array<{ url: string }> | null;
	project_id?: string | null;
	mcp_enabled?: boolean;
	mcp_allow_deletes?: boolean;
	mcp_prompts_collection?: string | null;
	mcp_system_prompt_enabled?: boolean;
	mcp_system_prompt?: string | null;
	project_owner?: string | null;
	project_usage?: string | null;
	org_name?: string | null;
	product_updates?: boolean | null;
	project_status?: string | null;
}

export interface DirectusUser {
	/** @primaryKey */
	id: string;
	first_name?: string | null;
	last_name?: string | null;
	email?: string | null;
	password?: string | null;
	location?: string | null;
	title?: string | null;
	description?: string | null;
	tags?: string[] | null;
	avatar?: DirectusFile | string | null;
	language?: string | null;
	tfa_secret?: string | null;
	status?: 'draft' | 'invited' | 'unverified' | 'active' | 'suspended' | 'archived';
	role?: DirectusRole | string | null;
	token?: string | null;
	last_access?: string | null;
	last_page?: string | null;
	provider?: string;
	external_identifier?: string | null;
	auth_data?: 'json' | null;
	email_notifications?: boolean | null;
	appearance?: null | 'auto' | 'light' | 'dark' | null;
	theme_dark?: string | null;
	theme_light?: string | null;
	theme_light_overrides?: 'json' | null;
	theme_dark_overrides?: 'json' | null;
	text_direction?: 'auto' | 'ltr' | 'rtl';
	policies?: DirectusAccess[] | string[];
}

export interface DirectusWebhook {
	/** @primaryKey */
	id: number;
	name?: string;
	method?: null;
	url?: string;
	status?: 'active' | 'inactive';
	data?: boolean;
	actions?: 'create' | 'update' | 'delete';
	collections?: string[];
	headers?: Array<{ header: string; value: string }> | null;
	was_active_before_deprecation?: boolean;
	migrated_flow?: DirectusFlow | string | null;
}

export interface DirectusDashboard {
	/** @primaryKey */
	id: string;
	name?: string;
	icon?: string;
	note?: string | null;
	date_created?: string | null;
	user_created?: DirectusUser | string | null;
	color?: string | null;
	panels?: DirectusPanel[] | string[];
}

export interface DirectusPanel {
	/** @primaryKey */
	id: string;
	dashboard?: DirectusDashboard | string;
	name?: string | null;
	icon?: string | null;
	color?: string | null;
	show_header?: boolean;
	note?: string | null;
	type?: string;
	position_x?: number;
	position_y?: number;
	width?: number;
	height?: number;
	options?: 'json' | null;
	date_created?: string | null;
	user_created?: DirectusUser | string | null;
}

export interface DirectusNotification {
	/** @primaryKey */
	id: number;
	timestamp?: string | null;
	status?: string | null;
	recipient?: DirectusUser | string;
	sender?: DirectusUser | string | null;
	subject?: string;
	message?: string | null;
	collection?: string | null;
	item?: string | null;
}

export interface DirectusShare {
	/** @primaryKey */
	id: string;
	name?: string | null;
	collection?: DirectusCollection | string;
	item?: string;
	role?: DirectusRole | string | null;
	password?: string | null;
	user_created?: DirectusUser | string | null;
	date_created?: string | null;
	date_start?: string | null;
	date_end?: string | null;
	times_used?: number | null;
	max_uses?: number | null;
}

export interface DirectusFlow {
	/** @primaryKey */
	id: string;
	name?: string;
	icon?: string | null;
	color?: string | null;
	description?: string | null;
	status?: string;
	trigger?: string | null;
	accountability?: string | null;
	options?: 'json' | null;
	operation?: DirectusOperation | string | null;
	date_created?: string | null;
	user_created?: DirectusUser | string | null;
	operations?: DirectusOperation[] | string[];
}

export interface DirectusOperation {
	/** @primaryKey */
	id: string;
	name?: string | null;
	key?: string;
	type?: string;
	position_x?: number;
	position_y?: number;
	options?: 'json' | null;
	resolve?: DirectusOperation | string | null;
	reject?: DirectusOperation | string | null;
	flow?: DirectusFlow | string;
	date_created?: string | null;
	user_created?: DirectusUser | string | null;
}

export interface DirectusTranslation {
	/** @primaryKey */
	id: string;
	/** @required */
	language: string;
	/** @required */
	key: string;
	/** @required */
	value: string;
}

export interface DirectusVersion {
	/** @primaryKey */
	id: string;
	key?: string;
	name?: string | null;
	collection?: DirectusCollection | string;
	item?: string;
	hash?: string | null;
	date_created?: string | null;
	date_updated?: string | null;
	user_created?: DirectusUser | string | null;
	user_updated?: DirectusUser | string | null;
	delta?: 'json' | null;
}

export interface DirectusExtension {
	enabled?: boolean;
	/** @primaryKey */
	id: string;
	folder?: string;
	source?: string;
	bundle?: string | null;
}

export interface Schema {
	courses: Course[];
	courses_files: CoursesFile[];
	event_results: EventResult[];
	event_volunteers: EventVolunteer[];
	personal_bests: PersonalBest[];
	running_clubs: RunningClub[];
	users: User[];
	user_statistics: UserStatistic[];
	volunteer_roles: VolunteerRole[];
	weekly_events: WeeklyEvent[];
	weekly_events_files: WeeklyEventsFile[];
	directus_access: DirectusAccess[];
	directus_activity: DirectusActivity[];
	directus_collections: DirectusCollection[];
	directus_comments: DirectusComment[];
	directus_fields: DirectusField[];
	directus_files: DirectusFile[];
	directus_folders: DirectusFolder[];
	directus_migrations: DirectusMigration[];
	directus_permissions: DirectusPermission[];
	directus_policies: DirectusPolicy[];
	directus_presets: DirectusPreset[];
	directus_relations: DirectusRelation[];
	directus_revisions: DirectusRevision[];
	directus_roles: DirectusRole[];
	directus_sessions: DirectusSession[];
	directus_settings: DirectusSettings;
	directus_users: DirectusUser[];
	directus_webhooks: DirectusWebhook[];
	directus_dashboards: DirectusDashboard[];
	directus_panels: DirectusPanel[];
	directus_notifications: DirectusNotification[];
	directus_shares: DirectusShare[];
	directus_flows: DirectusFlow[];
	directus_operations: DirectusOperation[];
	directus_translations: DirectusTranslation[];
	directus_versions: DirectusVersion[];
	directus_extensions: DirectusExtension[];
}

export enum CollectionNames {
	courses = 'courses',
	courses_files = 'courses_files',
	event_results = 'event_results',
	event_volunteers = 'event_volunteers',
	personal_bests = 'personal_bests',
	running_clubs = 'running_clubs',
	users = 'users',
	user_statistics = 'user_statistics',
	volunteer_roles = 'volunteer_roles',
	weekly_events = 'weekly_events',
	weekly_events_files = 'weekly_events_files',
	directus_access = 'directus_access',
	directus_activity = 'directus_activity',
	directus_collections = 'directus_collections',
	directus_comments = 'directus_comments',
	directus_fields = 'directus_fields',
	directus_files = 'directus_files',
	directus_folders = 'directus_folders',
	directus_migrations = 'directus_migrations',
	directus_permissions = 'directus_permissions',
	directus_policies = 'directus_policies',
	directus_presets = 'directus_presets',
	directus_relations = 'directus_relations',
	directus_revisions = 'directus_revisions',
	directus_roles = 'directus_roles',
	directus_sessions = 'directus_sessions',
	directus_settings = 'directus_settings',
	directus_users = 'directus_users',
	directus_webhooks = 'directus_webhooks',
	directus_dashboards = 'directus_dashboards',
	directus_panels = 'directus_panels',
	directus_notifications = 'directus_notifications',
	directus_shares = 'directus_shares',
	directus_flows = 'directus_flows',
	directus_operations = 'directus_operations',
	directus_translations = 'directus_translations',
	directus_versions = 'directus_versions',
	directus_extensions = 'directus_extensions'
}